// One room per browser: whichever tab holds the lock is in a room; another tab can take over.
// (Web Locks: the lock lives as long as the tab holds it, and goes away with the tab.)
//
//   const held = await claimBrowser({ steal, onLost })   null if another tab has it (and steal is false)
//   held.release()
//   onLost(): another tab took over
const NAME = "muzzies-room";

export function claimBrowser({ steal, onLost }) {
  return new Promise((resolve) => {
    navigator.locks
      .request(NAME, { steal, ifAvailable: !steal }, (lock) => {
        if (!lock) return resolve(null);
        return new Promise((release) => resolve({ release }));
      })
      .catch(() => onLost()); // taken over by another tab
  });
}
