// What a member decides about a knock, written to the room's doc (everyone sees it at once).
import { REJECT_LIMIT } from "./rules.js";

export function letIn(room, me, user) {
  room.doc.transact(() => {
    room.rejected.delete(user);
    room.members.set(user, { by: me.id, at: Date.now() });
  });
}

export function turnAway(room, me, user) {
  room.doc.transact(() => {
    room.members.delete(user);
    // Past the limit the room is locked anyway: no need to keep growing the list
    if (room.rejected.size < REJECT_LIMIT) room.rejected.set(user, { by: me.id, at: Date.now() });
  });
}

/** Whoever creates the room is its host, and the host is always a member */
export function settleHost(room, me, create) {
  if (create && !room.meta.has("host")) room.meta.set("host", me.id);
  if (room.meta.get("host") === me.id && !room.members.has(me.id)) room.members.set(me.id, { by: me.id, at: Date.now() });
}
