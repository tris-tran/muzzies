// The room's people as they show on screen: profiles checked against their keys, our own kept
// signed and up to date in the room, who's online (and how their connection is doing), who's host.
//
//   const people = roster({ room, state, me, profile, ready, online, pings })
//     profile(), ready(): our profile, and whether the room's copy is open (then we write ours in)
//     online(): the user ids connected now   pings(): { user: { rtt, at } } (see clock.svelte.js)
//   people.list     [{ id, name, emoji, color, me, online, verified, host, ping }]
//   people.person(id)   someone's profile (a placeholder for unknown ids)
//   people.signed   our profile and its signature, for our hello
import { profileText } from "./profile.js";
import { verifiedProfiles } from "./profiles.svelte.js";

export const NOBODY = { name: "Someone", emoji: "👤", color: "#444" };

export function roster({ room, state, me, profile, ready, online, pings }) {
  const profiles = verifiedProfiles(state.users);
  const person = (id) => profiles.valid[id] ?? NOBODY;
  let signed = null;

  // Ours, signed: in our hello, and in the room (again whenever it changes)
  $effect(() => {
    const p = { name: profile().name.trim() || NOBODY.name, emoji: profile().emoji, color: profile().color };
    const isReady = ready();
    me.sign(profileText(p)).then((sig) => {
      signed = { ...p, sig };
      if (isReady) room.users.set(me.id, { ...p, key: me.key, sig });
    });
  });

  const list = $derived.by(() => {
    const on = online();
    return Object.entries(profiles.valid)
      .filter(([id]) => state.members.value[id])
      .map(([id, p]) => ({
        id,
        ...p,
        me: id === me.id,
        online: on.includes(id),
        verified: id !== me.id && on.includes(id),
        host: id === state.meta.value.host,
        ping: pings()[id],
      }))
      .sort((a, b) => b.online - a.online || a.name.localeCompare(b.name));
  });

  return {
    person,
    get signed() {
      return signed;
    },
    get list() {
      return list;
    },
  };
}
