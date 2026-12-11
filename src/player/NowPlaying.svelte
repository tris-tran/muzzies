<script>
  // One line about what's on, for chat-only mode: the room's player state without the player.
  //   title, playing, target() (see playback.js)
  let { title, playing, target } = $props();
  let at = $state(0);

  $effect(() => {
    const tick = () => (at = target().at);
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  });

  const two = (n) => String(n).padStart(2, "0");
  /** 75 → "1:15", 3675 → "1:01:15" */
  function clock(seconds) {
    const s = Math.floor(seconds);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    if (h) return `${h}:${two(m)}:${two(s % 60)}`;
    return `${m}:${two(s % 60)}`;
  }
</script>

<p class="now">
  {#if title}
    <span class="state">
      {#if playing}▶{:else}⏸{/if}
    </span>
    <strong>{title}</strong>
    <span class="soft">{clock(at)}</span>
  {:else}
    <span class="soft">Nothing playing</span>
  {/if}
</p>

<style>
  .now {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin: 0;
    padding: 0.85rem 1.1rem;
    border-radius: var(--radius);
    background: var(--surface);
    font-size: 0.92rem;
  }
  .state {
    color: var(--accent);
  }
  strong {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 500;
  }
  .soft {
    font-variant-numeric: tabular-nums;
  }
</style>
