// The profiles in a room, keeping only the ones signed by the key they name (see identity.js), so
// nobody can put up a profile for someone else.
//   const profiles = verifiedProfiles(users)   users: live(room.users)
//   profiles.valid                             { id: { name, emoji, color, key, sig } }
import { verify, idOf } from "./identity.js";
import { profileText } from "./profile.js";

export function verifiedProfiles(users) {
  let valid = $state({});
  const checked = {}; // sig -> ok (plain: not state, only a memo)
  $effect(() => {
    const entries = Object.entries(users.value);
    Promise.all(
      entries.map(async ([id, p]) => {
        checked[p.sig] ??= (await idOf(p.key)) === id && (await verify(p.key, profileText(p), p.sig));
        return checked[p.sig] && [id, p];
      }),
    ).then((ok) => (valid = Object.fromEntries(ok.filter(Boolean))));
  });
  return {
    get valid() {
      return valid;
    },
  };
}
