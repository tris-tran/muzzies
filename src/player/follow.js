// Keeping a player where the room says it should be. Checks every second (and right away when the
// room's state changes), not only when someone presses something: a viewer who drifted, stalled
// while loading or couldn't start comes back in step by itself.
//   - far off (more than `drift` seconds): jump
//   - a little off: play 5% faster or slower until caught up (if the player can), so it's smooth
//   - loading (adapter.busy()): leave it alone
// And the other way, the person here:
//   - play / pause: the player's own events, f.local(playing)
//   - a jump: noticed by the check, because the time moved more than the clock allows since the
//     last check (and we didn't move it). Players' seek events aren't trusted for this: YouTube
//     reports them late, sometimes with the old time.
//
// The adapter: { time(), playing(), busy(), play(), pause(), seek(seconds), rate?(), setRate?(rate) }
//   playing(): not paused (it may still be loading: busy())   busy(): jumping or loading
//
//   const f = follower(adapter, { target, onchange, drift })   target(): { playing, at } (see playback.js)
//   f.check(changed)    changed: the room's state just changed (not the person here)
//   f.local(playing)    the player reports play or pause
//   const stop = f.start()
const CLOSE = 0.15; // seconds: close enough, normal speed
const NUDGE = 0.05; // 5% faster or slower to catch up
const JUMP = 1.5; // seconds the time may move unexpectedly between checks before it counts as a jump
const QUIET_MS = 1000; // after we move the player, its own changes for this long are ours

export function follower(adapter, { target, onchange, drift }) {
  let quietUntil = 0; // after our own jump: time moving isn't the person here
  let ours = null; // { playing, until }: the play or pause we just asked for (its event isn't the person here)
  let last = null; // { time, wall, playing, rate } at the last check
  const quiet = () => Date.now() < quietUntil;
  const hush = () => (quietUntil = Date.now() + QUIET_MS);
  function ask(playing) {
    ours = { playing, until: Date.now() + QUIET_MS };
    if (playing) adapter.play();
    else adapter.pause();
  }
  const isOurs = (playing) => ours?.playing === playing && Date.now() < ours.until;
  // Moving: playing and not loading. (A stall isn't a jump: the time only counts as moving while it moves.)
  const moving = () => adapter.playing() && !adapter.busy();
  const note = (time) => (last = { time, wall: Date.now(), moving: moving(), rate: adapter.rate?.() ?? 1 });
  /** Where the time should be now if nobody touched it since the last check */
  function expected() {
    if (!last.moving || !moving()) return last.time;
    return last.time + ((Date.now() - last.wall) / 1000) * last.rate;
  }
  /** Back to normal speed, or 5% faster or slower while a little off */
  function speedFor(s, off) {
    if (!s.playing || Math.abs(off) <= CLOSE) return 1;
    return 1 + Math.sign(off) * NUDGE;
  }

  /** Did the person here jump since the last check? */
  function jumped(time) {
    if (!last || quiet()) return false;
    return Math.abs(time - expected()) > JUMP;
  }

  function check(changed) {
    const time = adapter.time();
    // First: did the person here jump? (Before the busy check: a player is often loading right after a jump)
    if (!changed && jumped(time)) {
      note(time);
      return onchange({ playing: target().playing, at: time });
    }
    if (adapter.busy()) return note(time); // loading: leave it alone
    const s = target();
    const off = s.at - time;
    let now = time;
    if (Math.abs(off) > drift) {
      hush();
      adapter.seek(s.at);
      adapter.setRate?.(1);
      now = s.at;
    } else adapter.setRate?.(speedFor(s, off));
    if (s.playing !== adapter.playing()) ask(s.playing);
    note(now);
  }

  return {
    check,
    local(playing) {
      if (isOurs(playing)) return;
      const s = target();
      if (playing !== s.playing) onchange({ playing, at: adapter.time() });
      note(adapter.time());
    },
    start() {
      const timer = setInterval(() => check(false), 1000);
      return () => clearInterval(timer);
    },
  };
}
