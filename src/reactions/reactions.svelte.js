// Reactions: an emoji someone sends floats up over everyone's player, as a burst: BURST of them
// over BURST_MS, from about the same spot. One message per burst, each screen plays it. They're of
// the moment, so not kept in the room: sent over the link to whoever is connected.
// The bar keeps its order: only an emoji that isn't in it yet goes to the front (the last one leaves).
//   const reactions = createReactions({ post })   post(message): to everyone let in
//   reactions.floating   [{ id, emoji, x }]   (x: % across the screen)
//   reactions.recent     the bar's emoji (this browser's)
//   reactions.send(emoji)   reactions.receive(message) → true if it was a reaction
const RECENT_KEY = "muzzies-recent-emoji";
const STARTERS = ["❤️", "😂", "😱", "😭", "🔥", "🍿"];
const KEEP = 6;
const SHOW_MS = 3200; // how long one floats (see Floaters)
const BURST = 15;
const BURST_MS = 1500;
const SPREAD = 6; // % across the screen a burst's emoji stray from its spot
const MAX_FLOATING = 60; // a few bursts at once; someone spamming can't bury the screen

export const isEmoji = (e) => typeof e === "string" && e.length <= 16 && /\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(e);

function loadRecent() {
  try {
    const saved = JSON.parse(localStorage.getItem(RECENT_KEY));
    if (Array.isArray(saved) && saved.length) return saved.filter(isEmoji).slice(0, KEEP);
  } catch {
    /* nothing saved, or garbled: start over */
  }
  return STARTERS;
}

export function createReactions({ post }) {
  let floating = $state([]);
  let recent = $state(loadRecent());
  let n = 0;

  function float(emoji, x) {
    if (floating.length >= MAX_FLOATING) return;
    const id = ++n;
    floating.push({ id, emoji, x: Math.min(96, Math.max(2, x + (Math.random() - 0.5) * 2 * SPREAD)) });
    setTimeout(() => (floating = floating.filter((f) => f.id !== id)), SHOW_MS);
  }
  /** A burst from one spot */
  function burst(emoji) {
    const x = 10 + Math.random() * 80;
    for (let i = 0; i < BURST; i++) setTimeout(() => float(emoji, x), (i * BURST_MS) / BURST);
  }

  return {
    get floating() {
      return floating;
    },
    get recent() {
      return recent;
    },
    send(emoji) {
      if (!isEmoji(emoji)) return;
      if (!recent.includes(emoji)) {
        recent = [emoji, ...recent].slice(0, KEEP);
        localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
      }
      burst(emoji);
      post({ type: "react", emoji });
    },
    receive(m) {
      if (m?.type !== "react") return false;
      if (isEmoji(m.emoji)) burst(m.emoji);
      return true;
    },
  };
}
