<script>
  // The newcomer's screen while someone in the room decides. Nothing from the room reaches us
  // until then.  gaveUp: nobody let us in in time   others: how many are connected
  let { gaveUp, others, onretry, onleave } = $props();
</script>

<div class="waiting">
  {#if gaveUp}
    <h2>Nobody let you in</h2>
    <p class="soft">Maybe nobody's there right now, or they didn't see you knock.</p>
    <div class="buttons">
      <button type="button" class="btn primary" onclick={onretry}>Knock again</button>
      <button type="button" class="btn" onclick={onleave}>Back</button>
    </div>
  {:else}
    <div class="dots" aria-hidden="true"><span></span><span></span><span></span></div>
    <h2>Knocking…</h2>
    <p class="soft">
      {#if others}
        Someone in the room has to let you in. They'll see your name and safety code in their chat.
      {:else}
        Looking for the people in this room…
      {/if}
    </p>
    <button type="button" class="btn" onclick={onleave}>Back</button>
  {/if}
</div>

<style>
  .waiting {
    max-width: 28rem;
    margin: 15vh auto;
    text-align: center;
  }
  h2 {
    margin: 0.8rem 0 0.4rem;
    font-weight: 500;
  }
  p {
    margin: 0 0 1.4rem;
    line-height: 1.5;
  }
  .buttons {
    display: flex;
    gap: 0.6rem;
    justify-content: center;
  }
  .dots {
    display: flex;
    gap: 0.4rem;
    justify-content: center;
  }
  .dots span {
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    background: var(--accent);
    animation: bounce 1.2s infinite ease-in-out;
  }
  .dots span:nth-child(2) {
    animation-delay: 0.15s;
  }
  .dots span:nth-child(3) {
    animation-delay: 0.3s;
  }
  @keyframes bounce {
    0%,
    60%,
    100% {
      transform: translateY(0);
      opacity: 0.4;
    }
    30% {
      transform: translateY(-0.5rem);
      opacity: 1;
    }
  }
</style>
