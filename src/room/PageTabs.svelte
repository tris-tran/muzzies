<script>
  // The room's pages, beside the always-there chat: watching, and the movie proposals.
  //   page: 'watch' | 'proposals'   onpick(page)   proposed: how many movies are proposed
  let { page, onpick, proposed } = $props();
</script>

<div role="tablist" aria-label="Room pages">
  <button type="button" role="tab" aria-selected={page === "watch"} onclick={() => onpick("watch")}>▶ Watch</button>
  <button type="button" role="tab" aria-selected={page === "proposals"} onclick={() => onpick("proposals")}>
    🍿 Proposals{#if proposed}<span class="count">{proposed}</span>{/if}
  </button>
</div>

<style>
  .count {
    min-width: 1.3rem;
    padding: 0 0.35rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
    font-size: 0.72rem;
    font-weight: 600;
    line-height: 1.3rem;
    text-align: center;
  }
</style>
