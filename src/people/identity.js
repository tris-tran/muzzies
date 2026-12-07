// Who you are: a key pair made in this browser the first time (ECDSA P-256, kept in localStorage).
// Your id is a fingerprint of the public key. Not meant to be very secure: it lets two people
// check, by comparing the safety code over another channel (a call, a message), that they're
// talking to each other, and lets everyone check that a profile or a hello came from that key.
//
//   const me = await myIdentity()  → { id, key (public JWK), sign(text) }
//   await verify(key, text, sig)   → true if `sig` is `key`'s signature of `text`
//   await idOf(key)                → the id that belongs to a public key
//   safetyCode(id)                 → "a3f9 21bc 77de 0412", for reading out loud

const KEY = "muzzies-identity";
const ALGO = { name: "ECDSA", namedCurve: "P-256" };
const SIGN = { name: "ECDSA", hash: "SHA-256" };

const toBase64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const fromBase64 = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
const bytes = (text) => new TextEncoder().encode(text);

/** The public key's x and y: all that's needed to rebuild it, in a fixed order */
const publicPart = ({ kty, crv, x, y }) => ({ kty, crv, x, y });

export async function idOf(key) {
  const { crv, x, y } = publicPart(key);
  const digest = await crypto.subtle.digest("SHA-256", bytes(`${crv}|${x}|${y}`));
  return [...new Uint8Array(digest).slice(0, 8)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const safetyCode = (id) => id.match(/.{1,4}/g).join(" ");

export async function verify(key, text, sig) {
  try {
    const pub = await crypto.subtle.importKey("jwk", publicPart(key), ALGO, false, ["verify"]);
    return await crypto.subtle.verify(SIGN, pub, fromBase64(sig), bytes(text));
  } catch {
    return false;
  }
}

let mine = null;
export function myIdentity() {
  mine ??= (async () => {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY));
    } catch {
      /* make a new one */
    }
    if (!saved?.privateKey || !saved?.publicKey) {
      const pair = await crypto.subtle.generateKey(ALGO, true, ["sign", "verify"]);
      saved = {
        privateKey: await crypto.subtle.exportKey("jwk", pair.privateKey),
        publicKey: publicPart(await crypto.subtle.exportKey("jwk", pair.publicKey)),
      };
      localStorage.setItem(KEY, JSON.stringify(saved));
    }
    const privateKey = await crypto.subtle.importKey("jwk", saved.privateKey, ALGO, false, ["sign"]);
    return {
      id: await idOf(saved.publicKey),
      key: saved.publicKey,
      sign: async (text) => toBase64(await crypto.subtle.sign(SIGN, privateKey, bytes(text))),
    };
  })();
  return mine;
}
