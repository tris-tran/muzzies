// The main video: the one video file the host shares. It's its own entity in the room (the `main`
// map), pointing at the prepared copy in the host's browser storage (see store.js):
//   { id, title, name, duration, host, subtitles? }
//   id: the prepared copy's id · title: the file's name · name: what the host calls it
//   subtitles: { name, text (WebVTT) }, if the host added them (see subtitles.js)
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
    room.main.delete("subtitles"); // they were the old video's
  });
}

export const renameMain = (room, name) => room.main.set("name", name.trim().slice(0, 80) || room.main.get("title"));

/** The host added subtitles (they replace any there were), or took them away */
export const setSubtitles = (room, subtitles) => room.main.set("subtitles", subtitles);
export const removeSubtitles = (room) => room.main.delete("subtitles");

/** A queue entry for the main video */
export const mainEntry = (me) => ({ id: newId(), kind: "main", from: me.id, at: Date.now() });
