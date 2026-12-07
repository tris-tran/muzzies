// Viewer: play the host's prepared video in a <video>, fetching it piece by piece (Media Source
// Extensions). Keeps about AHEAD seconds ready past where we are, and lets go of what's more than
// BEHIND seconds back. Jumping somewhere we don't have yet fetches from the fragment there.
// A fragment is fetched in pieces of at most PIECE bytes, each appended as it arrives (the player
// reads a fragment across appends), so a big fragment neither waits whole nor needs a big request.
//
//   const stop = feed(video, source, { onError })     source: a fetcher (see transfer.js)
import { PIECE } from "./transfer.js";

const AHEAD = 60;
const BEHIND = 30;
const EVERY_MS = 300;

export function feed(video, source, { onError }) {
  let stopped = false;
  let meta = null;
  let buffer = null;
  let busy = false;
  let partial = null; // the fragment being appended piece by piece: { i, at } (at: its next byte)
  const media = new MediaSource();
  const url = URL.createObjectURL(media);
  video.src = url;

  /** The fragment playing at time t: the last one starting at or before it */
  function fragmentAt(t) {
    const index = meta.index;
    let lo = 0;
    let hi = index.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (index[mid][1] <= t) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }
  const range = (i) => [meta.index[i][0], meta.index[i + 1]?.[0] ?? meta.size];

  const whenUpdated = () =>
    new Promise((done, fail) => {
      buffer.addEventListener("updateend", done, { once: true });
      buffer.addEventListener("error", fail, { once: true });
    });
  async function append(bytes) {
    try {
      buffer.appendBuffer(bytes);
    } catch (err) {
      if (err.name !== "QuotaExceededError") throw err;
      await letGo(video.currentTime - 5); // full: let go of more of the past, try once more
      buffer.appendBuffer(bytes);
    }
    await whenUpdated();
  }
  async function letGo(before) {
    const b = buffer.buffered;
    if (!b.length || before <= b.start(0)) return;
    buffer.remove(0, before);
    await whenUpdated();
  }
  /** Fetch and append bytes start…end, a piece at a time */
  async function appendRange(start, end) {
    for (let at = start; at < end && !stopped; at += PIECE) await append(await source.get("video", at, Math.min(end, at + PIECE)));
  }
  /** Append the next piece of fragment `wanted`, or of the one already half appended if it's still the one */
  async function appendNext(wanted) {
    if (partial && wanted !== partial.i && wanted !== partial.i + 1) {
      buffer.abort(); // a jump elsewhere: drop the half-appended fragment, the player reads afresh
      partial = null;
    }
    if (!partial && wanted >= meta.index.length) return;
    partial ??= { i: wanted, at: range(wanted)[0] };
    const end = Math.min(range(partial.i)[1], partial.at + PIECE);
    const bytes = await source.get("video", partial.at, end);
    if (stopped) return;
    await append(bytes);
    partial.at = end;
    if (end === range(partial.i)[1]) partial = null;
  }
  /** Where what we have runs out, from time t on (null if we don't have t) */
  function readyUntil(t) {
    const b = buffer.buffered;
    for (let i = 0; i < b.length; i++) if (b.start(i) <= t + 0.3 && t < b.end(i)) return b.end(i);
    return null;
  }

  async function tick() {
    if (busy || stopped || !buffer || buffer.updating) return;
    busy = true;
    try {
      const t = video.currentTime;
      const until = readyUntil(t);
      if (until === null) await appendNext(fragmentAt(t));
      else if (until >= meta.duration - 0.2 && !partial) {
        if (media.readyState === "open") media.endOfStream();
      } else if (until < t + AHEAD || partial) await appendNext(fragmentAt(until - 0.05) + 1);
      if (!stopped) await letGo(t - BEHIND);
    } catch (err) {
      if (!stopped) onError(err);
    } finally {
      busy = false;
    }
  }

  let timer;
  media.addEventListener(
    "sourceopen",
    async () => {
      try {
        meta = JSON.parse(new TextDecoder().decode(await source.get("meta", 0, 0)));
        if (stopped) return;
        media.duration = meta.duration;
        buffer = media.addSourceBuffer(meta.mime);
        await appendRange(0, meta.initEnd);
        timer = setInterval(tick, EVERY_MS);
        tick();
      } catch (err) {
        if (!stopped) onError(err);
      }
    },
    { once: true },
  );
  video.addEventListener("seeking", () => setTimeout(tick));

  return () => {
    stopped = true;
    clearInterval(timer);
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  };
}
