// The room's connection, and who gets through it.
//
// A new connection only exchanges signed hellos. If their id is in the room's members, we let them
// through the link (network/link.js enforces it: nothing else is sent to a peer until admit()). If
// not, they're knocking: members see it in the chat, and any of them can let them in or turn them
// away. Unanswered for WAIT_MS: dropped. Once the room is locked (admission/rules.js), knocks are
// ignored. While we're the ones knocking, we let nobody through and only accept the room's copy,
// which members send once we're in: just what our hello said we lack (see sync.js).
//
//   const conn = connection({ code, room, state, me, clock, hello, onMessage, onGone })
//     hello(): our signed profile   onMessage(peer, user, m, bytes): from an admitted peer (not
//     doc or clock messages: handled here)   onGone(peer): a connection closed
//   conn.start() / conn.stop()   conn.link   conn.peerOf(user): their admitted connection
//   conn.member   conn.locked   conn.gaveUp   conn.others   conn.online (user ids)   conn.knocks
import { untrack } from "svelte";
import { on } from "svelte/events";
import { SvelteSet } from "svelte/reactivity";
import { lockedDown } from "../admission/rules.js";
import { connect } from "../network/link.js";
import { verify, idOf } from "../people/identity.js";
import { profileText } from "../people/profile.js";
import { NOBODY } from "../people/roster.svelte.js";
import { roomKey } from "./codes.js";
import { syncOver } from "./sync.js";

// How long a knock waits for an answer (VITE_KNOCK_WAIT_MS at build time, for trying it out)
const WAIT_MS = Number(import.meta.env.VITE_KNOCK_WAIT_MS) || 2 * 60_000;
const PING_EVERY_MS = 10_000; // the clock's pings (tiny): keep measuring clocks, and show who's slow

const helloText = (from, to) => `muzzies-hello|${from}|${to}`;

/** The profile in a hello, if it's signed by the hello's key (for showing their knock) */
async function helloProfile(key, p) {
  const ok = p && typeof p.name === "string" && (await verify(key, profileText(p), p.sig));
  if (!ok) return NOBODY;
  return { name: p.name.slice(0, 30), emoji: String(p.emoji).slice(0, 8), color: String(p.color).slice(0, 20) };
}

export function connection({ code, room, state, me, clock, hello, onMessage, onGone }) {
  let link = $state.raw(null);
  let sync = null;
  let stopped = false;
  let gaveUp = $state(false); // we knocked and nobody let us in
  let peerUser = $state({}); // peer id -> user id, once their hello checks out (null before)
  const admitted = new SvelteSet(); // peers let through the link
  const knocks = $state({}); // user id -> { user, peer, name, emoji, color, at, status: 'waiting' | 'gone' }
  const helloProfiles = {}; // user id -> the profile in their hello
  const helloSync = {}; // peer -> what their copy of the doc has, from their hello (see sync.js)
  const member = $derived(!!state.members.value[me.id]);
  const locked = $derived(lockedDown(state.rejected.value));
  const online = $derived([me.id, ...Object.values(peerUser).filter((id) => id && state.members.value[id])]);

  async function onPeers(ids) {
    for (const peer of Object.keys(peerUser).filter((p) => !ids.includes(p))) {
      delete peerUser[peer];
      delete helloSync[peer];
      admitted.delete(peer);
      onGone(peer);
    }
    for (const peer of ids.filter((id) => !(id in peerUser))) {
      peerUser[peer] = null; // connected, not checked yet
      // The only thing anyone gets before being let in: who we are
      link.greet(peer, { type: "hello", key: me.key, sig: await me.sign(helloText(link.id, peer)), profile: hello(), have: sync?.hello() });
    }
  }

  function receive(peer, m, bytes) {
    if (m?.type === "hello") return checkHello(peer, m);
    // While we're knocking: only the room's copy (members send it once we're in)
    if (!admitted.has(peer)) return !member && peerUser[peer] && sync?.receive(peer, m, bytes);
    if (sync?.receive(peer, m, bytes) || clock.receive(link, peer, peerUser[peer], m)) return;
    onMessage(peer, peerUser[peer], m, bytes);
  }

  /** Their hello is signed for this very connection, so it can't be replayed from elsewhere */
  async function checkHello(peer, m) {
    if (!m.key || typeof m.sig !== "string" || !(await verify(m.key, helloText(peer, link.id), m.sig))) return;
    const id = await idOf(m.key);
    helloProfiles[id] = await helloProfile(m.key, m.profile);
    helloSync[peer] = m.have;
    if (peer in peerUser) peerUser[peer] = id;
  }

  // Whenever who's connected or who's a member changes: let members through, drop the turned away
  // (and, once the room is locked, everyone else), and show a knock for the rest
  $effect(() => {
    const [yes, no, inside, closed] = [state.members.value, state.rejected.value, member, locked];
    for (const [peer, id] of Object.entries(peerUser)) {
      if (!id || admitted.has(peer) || (!no[id] && !inside)) continue; // knocking ourselves: let nobody in
      if (no[id] || (closed && !yes[id])) link?.drop(peer);
      else if (yes[id]) admit(peer);
      else untrack(() => knock(peer, id));
    }
  });

  function admit(peer) {
    admitted.add(peer);
    link.admit(peer);
    sync.welcome(peer, helloSync[peer]); // just what they lack
    clock.ping(link, peer);
  }

  function knock(peer, user) {
    if (knocks[user]?.peer === peer) return;
    knocks[user] = { ...(helloProfiles[user] ?? NOBODY), user, peer, at: Date.now(), status: "waiting" };
    setTimeout(() => {
      if (room.members.has(user) || room.rejected.has(user) || knocks[user]?.peer !== peer) return;
      knocks[user].status = "gone";
      link?.drop(peer);
    }, WAIT_MS);
  }

  let giveUpTimer;
  function start() {
    gaveUp = false;
    peerUser = {};
    admitted.clear();
    connect({ room: roomKey(code), onPeers, onMessage: receive, onLog: (text) => console.debug("link:", text) }).then((l) => {
      if (stopped) return l.close();
      link = l;
      sync = syncOver(room.doc, l);
    });
    // Knocking: give up if nobody lets us in
    clearTimeout(giveUpTimer);
    if (room.members.has(me.id)) return;
    giveUpTimer = setTimeout(() => {
      if (room.members.has(me.id)) return;
      gaveUp = true;
      close();
    }, WAIT_MS);
  }
  function close() {
    sync?.stop();
    link?.close();
    sync = null;
    link = null;
  }
  const pinger = setInterval(() => admitted.forEach((peer) => link && clock.ping(link, peer)), PING_EVERY_MS);
  const stopListening = on(window, "pagehide", () => link?.close());

  return {
    start,
    stop() {
      stopped = true;
      clearInterval(pinger);
      clearTimeout(giveUpTimer);
      stopListening();
      close();
    },
    peerOf: (user) => Object.keys(peerUser).find((p) => peerUser[p] === user && admitted.has(p)),
    get link() {
      return link;
    },
    get member() {
      return member;
    },
    get locked() {
      return locked;
    },
    get gaveUp() {
      return gaveUp;
    },
    get others() {
      return Object.values(peerUser).filter(Boolean).length;
    },
    get online() {
      return online;
    },
    get knocks() {
      return knocks;
    },
  };
}
