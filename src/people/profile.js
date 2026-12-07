// Your tiny profile: a name, an emoji and a color. Kept in this browser and copied, signed, into
// every room you join.

const KEY = "muzzies-profile";
export const EMOJI = ["🍿", "🦊", "🐱", "🐶", "🐸", "🦉", "🐙", "🌵", "🌙", "⭐", "🍄", "🎧"];
export const COLORS = ["#e9b44c", "#e76f51", "#f4a3c0", "#9b8cf2", "#5fa8f5", "#4fc3a1", "#a3c94f", "#c9c9c9"];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function loadProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (p && typeof p.name === "string") return { name: p.name, emoji: p.emoji || EMOJI[0], color: p.color || COLORS[0] };
  } catch {
    /* a fresh one */
  }
  return { name: "", emoji: pick(EMOJI), color: pick(COLORS) };
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(profile));
  } catch {
    /* not remembered: fine */
  }
}

/** What gets signed: the profile's fields in a fixed order */
export const profileText = (p) => JSON.stringify(["muzzies-profile", p.name, p.emoji, p.color]);
