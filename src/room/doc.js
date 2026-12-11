// The room as one shared object: a Yjs document. Everyone in the room holds a copy (kept in this
// browser too, with IndexedDB) and the copies merge whenever two browsers meet (see sync.js).
// A browser keeps one room: opening another one deletes every other room's copy here (the room
// itself lives on with its other members; coming back means getting its copy from them again).
//
//   meta      Y.Map   host: the creator's id
//   members   Y.Map   id -> { by, at }   who's been let in, and by whom (the creator lets themself in)
//   rejected  Y.Map   id -> { by, at }   who's been turned away: nobody sends them anything
//   users     Y.Map   id -> { name, emoji, color, key, sig }   (each person writes their own, signed)
//   chat      Y.Array { id, from, text, at }
//   main      Y.Map   the main video: the one file the host shares (see sharing/main.js)
//   playlist  Y.Array the queue: { id, kind: 'youtube', videoId, from, at } | { id, kind: 'main', from, at }
//   player    Y.Map   what's on and where (see player/playback.js)
//   Movie proposals, by theme (see proposals/proposals.svelte.js): flat maps, keyed so that people
//   writing at once never overwrite each other
//   themes    Y.Map   id -> { name, from, at }
//   proposals Y.Map   id -> { theme, title, links: [url], from, at, edited?: { by, at } }   (anyone edits)
//   votes     Y.Map   "proposal:user" -> { proposal, user, vote: 1 | -1 }   (one each: like or dislike)
//   comments  Y.Map   id -> { proposal, from, text, at }
import * as Y from "yjs";
import { IndexeddbPersistence } from "y-indexeddb";

const PREFIX = "muzzies-room-";
const CURRENT = "muzzies-current-room";

/** The room this browser is in (or was last in), or null */
export const currentRoom = () => localStorage.getItem(CURRENT);

/** Delete every other room's copy in this browser (and what was chosen there) */
async function forgetOtherRooms(code) {
  const previous = currentRoom();
  localStorage.setItem(CURRENT, code);
  if (previous !== code) localStorage.removeItem("muzzies-syncing"); // a choice made in the old room (see Room)
  const names = new Set((await indexedDB.databases?.().catch(() => []))?.map((d) => d.name) ?? []);
  if (previous) names.add(PREFIX + previous); // browsers that can't list them
  const others = [...names].filter((name) => name?.startsWith(PREFIX) && name !== PREFIX + code);
  await Promise.all(
    others.map(
      (name) => new Promise((done) => Object.assign(indexedDB.deleteDatabase(name), { onsuccess: done, onerror: done, onblocked: done })),
    ),
  );
}

export function openRoom(code) {
  const doc = new Y.Doc();
  const forgotten = forgetOtherRooms(code);
  const saved = new IndexeddbPersistence(PREFIX + code, doc);
  return {
    doc,
    ready: Promise.all([forgotten, saved.whenSynced]),
    meta: doc.getMap("meta"),
    members: doc.getMap("members"),
    rejected: doc.getMap("rejected"),
    users: doc.getMap("users"),
    chat: doc.getArray("chat"),
    playlist: doc.getArray("playlist"),
    main: doc.getMap("main"),
    player: doc.getMap("player"),
    themes: doc.getMap("themes"),
    proposals: doc.getMap("proposals"),
    votes: doc.getMap("votes"),
    comments: doc.getMap("comments"),
    close: () => (saved.destroy(), doc.destroy()),
  };
}

export const newId = () => crypto.randomUUID().slice(0, 13);
