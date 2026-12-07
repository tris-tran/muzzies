// The room's player state, part of the shared doc (the `player` map), and the one truth every
// player follows:
//   item      what's on: { kind: 'youtube', id, videoId } | { kind: 'file', id, title, from } | null
//   playing   playing or paused
//   at        seconds into it, at the moment it was written…
//   setAt     …which is this Date.now() on the writer's computer
//   by        the writer's id (to read setAt with their clock: see network/clock.js)
//
//   const pb = playback(room, me, clock)
//   pb.target()                  { playing, at }: where the video should be right now, here
//   pb.set({ playing, at })      someone played, paused or jumped
//   pb.load(item, playing)       put something on, from the start
//   pb.clear()                   nothing on

export function playback(room, me, clock) {
  const map = room.player;

  function write(fields) {
    room.doc.transact(() => {
      for (const [key, value] of Object.entries(fields)) map.set(key, value);
      map.set("setAt", Date.now());
      map.set("by", me.id);
    });
  }

  return {
    target() {
      const playing = !!map.get("playing");
      const at = map.get("at") ?? 0;
      if (!playing) return { playing, at };
      const since = Date.now() - clock.toLocal(map.get("setAt") ?? Date.now(), map.get("by"));
      return { playing, at: Math.max(0, at + since / 1000) };
    },
    set({ playing, at }) {
      write({ playing, at: Math.max(0, at) });
    },
    load(item, playing) {
      write({ item, playing, at: 0 });
    },
    clear() {
      write({ item: null, playing: false, at: 0 });
    },
  };
}
