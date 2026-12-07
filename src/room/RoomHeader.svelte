<script>
  // The room's top bar: back to the lobby, the room code, chat only, the invite link, your profile.
  //   member: we're in (not knocking)   chatOnly   ontogglechat(), onedit(), onleave()
  let { code, profile, member, chatOnly, ontogglechat, onedit, onleave } = $props();
  let copied = $state(false);

  function invite() {
    navigator.clipboard?.writeText(location.href).then(() => {
      copied = true;
      setTimeout(() => (copied = false), 2000);
    });
  }
</script>

<header>
  <button type="button" class="btn" onclick={onleave} title="Back to the lobby">←</button>
  <h1>Room <code>{code}</code></h1>
  {#if member}
    <button
      type="button"
      class="btn"
      class:on={chatOnly}
      onclick={ontogglechat}
      title="Just the chat, e.g. on your phone next to the big screen"
    >
      💬 Chat only
    </button>
    <button type="button" class="btn" onclick={invite}>
      {#if copied}Copied ✓{:else}Copy invite link{/if}
    </button>
  {/if}
  <button type="button" class="btn" onclick={onedit}>{profile.emoji} {profile.name || "You"}</button>
</header>

<style>
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem 0.8rem;
    max-width: 90rem;
    margin: 0 auto;
    padding: 1rem 0 0.8rem;
  }
  h1 {
    flex: 1;
    min-width: 9rem;
    margin: 0;
    font-size: 1.2rem;
    font-weight: 500;
  }
  .on {
    border-color: var(--accent);
  }
  @media (max-width: 620px) {
    h1 {
      font-size: 1rem;
    }
    header :global(.btn) {
      padding: 0.4rem 0.75rem;
      font-size: 0.82rem;
    }
  }
</style>
