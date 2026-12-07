// Room codes. The site is public, so the room code is what keeps strangers out: it lives in the
// address after the # (never sent to any server) and is shared as a link.

const ABC = "abcdefghijkmnpqrstuvwxyz23456789";
const VALID = /^[a-z0-9-]{6,40}$/i;

const LENGTH = 10;

export const newCode = () => [...crypto.getRandomValues(new Uint8Array(LENGTH))].map((b) => ABC[b % ABC.length]).join("");

/** A room code typed in or pasted: the code itself, or a whole invite link */
export function cleanCode(text) {
  const code = text.trim().split("#").pop().trim();
  if (!VALID.test(code)) return "";
  return code;
}

/** The room code in the address, or '' */
export const codeFromHash = () => cleanCode(decodeURIComponent(location.hash.slice(1)));

/** What gets hashed into the tracker's info hash */
export const roomKey = (code) => `muzzies/${code}`;
