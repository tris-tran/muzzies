// A Yjs type as Svelte state: `live(chat).value` is the plain-JSON copy, updated on every change.
// liveRoom(room): every part of a room (see doc.js) that way: `state.members.value`, …, `state.stop()`.
const PARTS = ["meta", "members", "rejected", "users", "chat", "playlist", "main", "player", "themes", "proposals", "votes", "comments"];

export function live(ytype) {
  let value = $state(ytype.toJSON());
  const update = () => (value = ytype.toJSON());
  ytype.observeDeep(update);
  return {
    get value() {
      return value;
    },
    stop: () => ytype.unobserveDeep(update),
  };
}

export function liveRoom(room) {
  const parts = Object.fromEntries(PARTS.map((name) => [name, live(room[name])]));
  return { ...parts, stop: () => Object.values(parts).forEach((part) => part.stop()) };
}
