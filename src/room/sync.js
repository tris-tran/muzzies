// Keeping the room's copies of its doc in step over the room's link, with Yjs's own sync protocol
// (y-protocols/sync, what y-webrtc and y-websocket use):
//   step 1: what a copy has (its state vector: a few bytes)   step 2: what the other one lacks
//   update: a change, as it happens
// Every hello carries our step 1 (the hello is all that goes out before someone is let in, see
// connection.svelte.js). When we let a peer in, we answer theirs with step 2: only what they lack,
// so coming back after a day means getting that day's changes, not the whole room. From then on,
// every change goes to everyone let in.
//
// Binary, through link.sendBytes / postBytes, in pieces of at most PIECE bytes: a data channel
// message has a size limit (about 256 kB in Chrome), and a big room's first sync must not break on
// it, nor hold up the small messages (play, pause, pings) behind it.
//
//   const sync = syncOver(doc, link)
//   sync.hello()                      our step 1, for our hello (text)
//   sync.welcome(peer, theirs)        they're let in: send what they lack (theirs: their hello's step 1)
//   sync.receive(peer, m, bytes)      true if it was a sync message (it's applied, and answered if need be)
//   sync.stop()
import * as decoding from "lib0/decoding";
import * as encoding from "lib0/encoding";
import * as protocol from "y-protocols/sync";

const PIECE = 64 * 1024;
const FROM_LINK = Symbol("link"); // changes that came from the link: not sent back out

const toBase64 = (u8) => btoa(Array.from(u8, (b) => String.fromCharCode(b)).join(""));
const fromBase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));

export function syncOver(doc, link) {
  let sent = 0;
  const partial = {}; // "peer:message id" -> the pieces so far

  /** A sync message to one peer (to) or to everyone let in (to: null), in pieces */
  async function send(to, message) {
    const id = sent++;
    const n = Math.max(1, Math.ceil(message.length / PIECE));
    for (let i = 0; i < n; i++) {
      const header = { type: "y", id, i, n };
      const piece = message.subarray(i * PIECE, (i + 1) * PIECE);
      if (to && !(await link.sendBytes(to, header, piece))) return;
      if (!to) await link.postBytes(header, piece);
    }
  }

  /** The whole message once its last piece is in (pieces of one message arrive in order) */
  function collect(peer, { id, i, n }, bytes) {
    const key = `${peer}:${id}`;
    if (i === 0) partial[key] = [];
    if (partial[key]?.length !== i) return null; // we missed its start (let in halfway through)
    partial[key].push(bytes.slice());
    if (i < n - 1) return null;
    const pieces = partial[key];
    delete partial[key];
    const whole = new Uint8Array(pieces.reduce((sum, p) => sum + p.length, 0));
    pieces.reduce((at, p) => (whole.set(p, at), at + p.length), 0);
    return whole;
  }

  /** Reads a sync message; a step 1 gets its step 2 back */
  function apply(peer, message) {
    try {
      const reply = encoding.createEncoder();
      protocol.readSyncMessage(decoding.createDecoder(message), reply, doc, FROM_LINK);
      if (encoding.length(reply) > 0) send(peer, encoding.toUint8Array(reply));
    } catch {
      /* a broken message: ignore it */
    }
  }

  const onUpdate = (update, origin) => {
    if (origin === FROM_LINK) return;
    const message = encoding.createEncoder();
    protocol.writeUpdate(message, update);
    send(null, encoding.toUint8Array(message));
  };
  doc.on("update", onUpdate);

  return {
    hello() {
      const message = encoding.createEncoder();
      protocol.writeSyncStep1(message, doc);
      return toBase64(encoding.toUint8Array(message));
    },
    welcome(peer, theirs) {
      try {
        if (typeof theirs === "string") return apply(peer, fromBase64(theirs));
      } catch {
        /* not a step 1 we can read: send everything */
      }
      // No step 1 in their hello: everything
      const message = encoding.createEncoder();
      protocol.writeSyncStep2(message, doc);
      send(peer, encoding.toUint8Array(message));
    },
    receive(peer, m, bytes) {
      if (m?.type !== "y") return false;
      const whole = bytes && Number.isInteger(m.i) && Number.isInteger(m.n) && collect(peer, m, bytes);
      if (whole) apply(peer, whole);
      return true;
    },
    stop: () => doc.off("update", onUpdate),
  };
}
