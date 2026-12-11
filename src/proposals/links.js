// A proposal's links: web addresses only (http, https), a handful at most. And its trailer: a
// YouTube video id.
const MAX_LINKS = 5;

/** The web addresses in some text (http and https only): at most a handful */
export function linksIn(text) {
  const words = String(text).split(/\s+/);
  return words.filter((w) => safeLink(w)).slice(0, MAX_LINKS);
}
/** Only real web links get shown as links (anyone in the room can write in the doc) */
export function safeLink(text) {
  try {
    return ["http:", "https:"].includes(new URL(text).protocol) && text.length <= 500;
  } catch {
    return false;
  }
}

/** A YouTube video id as kept in the doc (11 letters, digits, - or _), or '' */
export const trailerId = (id) => (/^[\w-]{11}$/.test(String(id)) && id) || "";
