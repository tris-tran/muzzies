<script>
  // How someone's connection is doing, from the clock's pings (network/clock.svelte.js): the latest
  // round trip, marked when it's slow, or "no answer" when the pings stopped coming back.
  //   ping: { rtt, at } or undefined (no answer yet)
  let { ping } = $props();
  const SLOW_MS = 300;
  const SILENT_MS = 32_000; // about three pings unanswered
  let now = $state(Date.now());

  $effect(() => {
    const timer = setInterval(() => (now = Date.now()), 2000);
    return () => clearInterval(timer);
  });
</script>

{#if !ping}
  <span class="ping soft" title="Measuring the connection…">…</span>
{:else if now - ping.at > SILENT_MS}
  <span class="ping silent" title="Not answering: their connection may be in trouble">no answer</span>
{:else}
  <span class="ping" class:slow={ping.rtt > SLOW_MS} title="Round trip to them">{ping.rtt} ms</span>
{/if}

<style>
  .ping {
    font-size: 0.72rem;
    color: var(--soft);
    font-variant-numeric: tabular-nums;
  }
  .slow {
    color: var(--accent);
  }
  .silent {
    color: #e0675a;
  }
</style>
