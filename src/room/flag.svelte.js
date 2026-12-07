// A yes/no remembered in this browser (localStorage), as Svelte state.
//   const chatOnly = storedFlag("muzzies-chat-only");   chatOnly.on   chatOnly.set(true)
export function storedFlag(key) {
  let on = $state(localStorage.getItem(key) === "1");
  return {
    get on() {
      return on;
    },
    set(value) {
      on = value;
      localStorage.setItem(key, String(Number(value)));
    },
  };
}
