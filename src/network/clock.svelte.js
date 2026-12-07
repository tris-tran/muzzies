// How far other people's clocks are from ours, so a time written on their computer means the same
// moment here. Like NTP, over the data channel: we send our time, they answer with theirs, and
// half the round trip is how long the answer took to arrive. The sample with the shortest round
// trip is the most trustworthy, so we keep the best of the last few.
// The pings double as a health check: the latest round trip with each person, and when it came,
// shows on screen who's slow or not answering.
//
//   const clock = createClock()
//   clock.ping(link, peer)                      ask (now and every so often)
//   clock.receive(link, peer, user, message)    feed it every message; true if it was a clock one
//   clock.toLocal(ms, user)                     a Date.now() from `user`'s computer, as ours
//   clock.pings                                 { user: { rtt, at } }: the latest answer from each (state)
const KEEP = 5; // samples per person

export function createClock() {
  const samples = {}; // user id -> [{ offset, rtt }] (offset: their clock minus ours)
  const pings = $state({}); // user id -> { rtt, at }

  function best(user) {
    const list = samples[user];
    if (!list?.length) return 0;
    return list.toSorted((a, b) => a.rtt - b.rtt)[0].offset;
  }

  return {
    ping(link, peer) {
      link.post({ type: "clock", t0: Date.now() }, peer);
    },
    receive(link, peer, user, m) {
      if (m?.type === "clock" && typeof m.t0 === "number") {
        link.post({ type: "clock-back", t0: m.t0, t1: Date.now() }, peer);
        return true;
      }
      if (m?.type !== "clock-back" || typeof m.t0 !== "number" || typeof m.t1 !== "number") return false;
      const now = Date.now();
      const rtt = now - m.t0;
      if (!user || rtt < 0 || rtt > 10_000) return true;
      const list = [...(samples[user] ?? []), { offset: m.t1 - (m.t0 + rtt / 2), rtt }].slice(-KEEP);
      samples[user] = list;
      pings[user] = { rtt, at: now };
      return true;
    },
    toLocal(ms, user) {
      return ms - best(user);
    },
    get pings() {
      return pings;
    },
  };
}
