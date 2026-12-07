// The queue (the doc's playlist) and moving along it: what's on comes from the room's player state.
//   const queue = createQueue({ room, state, me, pb, person })   pb: see player/playback.js
//   queue.items   queue.item (what's on)   queue.nowTitle
//   queue.play(entry)   queue.add(entry) (and play it if nothing is on)   queue.addYouTube(videoId)
//   queue.remove(entry)   queue.next()
import { newId } from "../room/doc.js";

export function createQueue({ room, state, me, pb, person }) {
  const items = $derived(state.playlist.value.map((entry) => ({ kind: "youtube", ...entry, name: person(entry.from).name })));
  const item = $derived(state.player.value.item ?? null);
  const nowTitle = $derived.by(() => {
    if (item?.kind === "main") return state.main.value.name ?? "The main video";
    if (item?.kind === "youtube") return "YouTube video";
    return "";
  });

  function play(entry) {
    if (entry.kind === "main") pb.load({ kind: "main", id: entry.id }, false);
    else pb.load({ kind: "youtube", id: entry.id, videoId: entry.videoId }, true);
  }
  function add(entry) {
    room.playlist.push([entry]);
    if (!item) play(entry);
  }

  return {
    get items() {
      return items;
    },
    get item() {
      return item;
    },
    get nowTitle() {
      return nowTitle;
    },
    play,
    add,
    addYouTube: (videoId) => add({ id: newId(), kind: "youtube", videoId, from: me.id, at: Date.now() }),
    remove(entry) {
      const i = room.playlist.toArray().findIndex((e) => e.id === entry.id);
      if (i >= 0) room.playlist.delete(i, 1);
    },
    /** The video finished: on to the next one (everyone may do this at once: same result) */
    next() {
      const list = room.playlist.toArray();
      const i = list.findIndex((e) => e.id === item?.id);
      if (i >= 0 && list[i + 1]) play(list[i + 1]);
      else pb.set({ playing: false, at: 0 });
    },
  };
}
