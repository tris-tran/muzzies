// When the room stops listening to knocks: after this many people have been turned away, it may
// be under attack, so only members get in from then on (nobody else is shown or answered).
export const REJECT_LIMIT = 100;

export const lockedDown = (rejected) => Object.keys(rejected).length >= REJECT_LIMIT;
