// The prepared video travels in pieces: a viewer asks the host for a byte range of 'meta' (the
// description, as JSON) or 'video' (video.mp4), and the host sends it back in chunks.
//
//   viewer → host   { type: 'get', req, name, start, end }               (JSON)
//   host → viewer   { type: 'part', req, last } + bytes                  (binary, in order)
//                   { type: 'part', req, error }                          (JSON, if it can't)
import { preparedFile } from "./store.js";

const CHUNK = 64 * 1024; // per message: data channels don't like big ones
export const PIECE = 4 * 1024 * 1024; // the most one request may ask for
const TIMEOUT_MS = 60_000;

/** Host: answer a 'get' from `peer` with the prepared video `meta` (or an error if there's none) */
export async function serve(link, peer, m, meta) {
  const fail = (error) => link.post({ type: "part", req: m.req, error }, peer);
  if (!meta) return fail("Nothing prepared to share.");
  let bytes;
  if (m.name === "meta") bytes = new TextEncoder().encode(JSON.stringify(meta));
  else if (m.name === "video") {
    const start = Math.max(0, Number(m.start) || 0);
    const end = Math.min(meta.size, Number(m.end) || meta.size);
    if (end <= start || end - start > PIECE) return fail("Bad range.");
    bytes = new Uint8Array(await (await preparedFile()).slice(start, end).arrayBuffer());
  } else return fail("Unknown file.");
  for (let at = 0; at < bytes.length; at += CHUNK) {
    const sent = await link.sendBytes(peer, { type: "part", req: m.req, last: at + CHUNK >= bytes.length }, bytes.subarray(at, at + CHUNK));
    if (!sent) return; // they're gone
  }
}

/** Viewer: ask `peer` (the host) for pieces. get(name, start, end) → Promise<Uint8Array> (start, end: for 'video') */
export function fetcher(link, peer) {
  const waiting = new Map(); // req -> { parts, resolve, reject, timer }
  let n = 0;
  return {
    peer,
    get(name, start, end) {
      return new Promise((resolve, reject) => {
        const req = ++n;
        const timer = setTimeout(() => (waiting.delete(req), reject(new Error("The host didn’t answer."))), TIMEOUT_MS);
        waiting.set(req, { parts: [], resolve, reject, timer });
        link.post({ type: "get", req, name, start, end }, peer);
      });
    },
    /** Feed it every 'part' message from the host */
    receive(m, bytes) {
      const w = waiting.get(m.req);
      if (!w) return;
      if (m.error) {
        waiting.delete(m.req);
        clearTimeout(w.timer);
        return w.reject(new Error(m.error));
      }
      w.parts.push(bytes.slice());
      if (!m.last) return;
      waiting.delete(m.req);
      clearTimeout(w.timer);
      const whole = new Uint8Array(w.parts.reduce((sum, p) => sum + p.length, 0));
      let at = 0;
      for (const p of w.parts) (whole.set(p, at), (at += p.length));
      w.resolve(whole);
    },
    /** The host went away: fail whatever is still waiting */
    stop() {
      for (const w of waiting.values()) (clearTimeout(w.timer), w.reject(new Error("The host left.")));
      waiting.clear();
    },
  };
}
