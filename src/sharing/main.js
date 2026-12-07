// The main video: the one video file the host shares. It's its own entity in the room (the `main`
// map), pointing at the prepared copy in the host's browser storage (see store.js):
//   { id, title, name, duration, host }
//   id: the prepared copy's id · title: the file's name · name: what the host calls it
// It's queued like a YouTube video: a playlist entry { kind: 'main' } always means the main video.
import { newId } from "../room/doc.js";

/** The host prepared a new main video (it replaces the old one) */
export function setMain(room, meta, me) {
  room.doc.transact(() => {
    room.main.set("id", meta.id);
    room.main.set("title", meta.title);
    room.main.set("name", meta.title.replace(/\.[^.]+$/, ""));
    room.main.set("duration", meta.duration);
    room.main.set("host", me.id);
  });
}

export const renameMain = (room, name) => room.main.set("name", name.trim().slice(0, 80) || room.main.get("title"));

/** A queue entry for the main video */
export const mainEntry = (me) => ({ id: newId(), kind: "main", from: me.id, at: Date.now() });
