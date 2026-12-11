<script>
  // The first screen: your profile, then create a room or join one with its code (or invite link).
  // Opened from an invite link (`code` given): just your profile and a button to join that room.
  // `current`: the room this browser is in. It keeps one room, so going to another one leaves it.
  import ProfileEditor from "../people/ProfileEditor.svelte";
  import { cleanCode } from "../room/codes.js";
  import CurrentRoom from "./CurrentRoom.svelte";

  let { me, profile = $bindable(), code, current, oncreate, onjoin } = $props();
  // svelte-ignore state_referenced_locally (only where the field starts)
  let joinText = $state(code);
  let joinCode = $derived(cleanCode(joinText));
  let named = $derived(!!profile.name.trim());

  function join(event) {
    event.preventDefault();
    if (named && joinCode) onjoin(joinCode);
  }
</script>

<main class="lobby">
  <h1>🍿 Muzzies</h1>
  <p class="soft">Watch videos together.</p>

  <ProfileEditor {me} bind:profile />

  {#if current && current !== code}
    <CurrentRoom {current} {named} onback={() => onjoin(current)} />
  {/if}

  {#if code}
    <form class="invited" onsubmit={join}>
      <h2>You're invited to room <code>{code}</code></h2>
      <p class="soft">Someone inside will let you in.</p>
      <button type="submit" class="btn primary" disabled={!named}>Join the room</button>
    </form>
  {:else}
    <div class="choices">
      <section>
        <h2>New room</h2>
        <p class="soft">You'll be the host: you can also share video files from your computer.</p>
        <button type="button" class="btn primary" disabled={!named} onclick={oncreate}>Create a room</button>
      </section>
      <form onsubmit={join}>
        <h2>Join a room</h2>
        <input bind:value={joinText} placeholder="Room code or invite link" aria-label="Room code" />
        <button type="submit" class="btn" disabled={!named || !joinCode}>Join</button>
      </form>
    </div>
  {/if}
  {#if !named}<p class="soft hint">Pick a name first.</p>{/if}
</main>

<style>
  .lobby {
    max-width: 40rem;
    margin: 8vh auto;
  }
  h1 {
    margin: 0;
    font-size: 2.4rem;
    font-weight: 500;
  }
  h1 + p {
    margin: 0.3rem 0 2rem;
  }
  h2 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 500;
  }
  .choices {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    margin-top: 1.5rem;
  }
  section,
  form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.8rem;
    padding: 1.4rem;
    border-radius: var(--radius);
    background: var(--surface);
  }
  form input {
    width: 100%;
  }
  .invited {
    margin-top: 1.5rem;
  }
  .invited p {
    margin: 0;
    font-size: 0.9rem;
  }
  section p {
    margin: 0;
    font-size: 0.9rem;
  }
  .hint {
    font-size: 0.85rem;
  }
  @media (max-width: 620px) {
    .choices {
      grid-template-columns: 1fr;
    }
  }
</style>
