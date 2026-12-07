// How much of the main video each syncing viewer has ready: reported by them every couple of
// seconds over the link (not stored in the room: it changes all the time). A report not renewed
// for a while means they stopped syncing or left.
//   const buffers = createBuffers()
//   buffers.report(user, { ahead, waiting })   ahead: seconds ready past where they are
//   buffers.fresh                              { user: { ahead, waiting } }, only recent ones
const STALE_MS = 6000;

export function createBuffers() {
  const reports = $state({}); // user -> { ahead, waiting, at }
  let now = $state(Date.now());
  const timer = setInterval(() => (now = Date.now()), 1000);
  return {
    report(user, { ahead, waiting }) {
      if (!user || typeof ahead !== "number") return;
      reports[user] = { ahead: Math.max(0, ahead), waiting: !!waiting, at: Date.now() };
    },
    get fresh() {
      return Object.fromEntries(Object.entries(reports).filter(([, r]) => now - r.at < STALE_MS));
    },
    stop: () => clearInterval(timer),
  };
}
