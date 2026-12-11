<script>
  // The host's video being prepared to share: progress, or what went wrong.
  //   title, progress (0…1), error   oncancel, onclose (dismiss an error)
  let { title, progress, error, oncancel, onclose } = $props();
</script>

<div class="preparing" class:failed={error}>
  {#if error}
    <span><strong>{title}</strong>: {error}</span>
    <button type="button" class="btn" onclick={onclose}>OK</button>
  {:else}
    <span>Preparing <strong>{title}</strong> to share… {Math.floor(progress * 100)}%</span>
    <progress max="1" value={progress}></progress>
    <button type="button" class="btn" onclick={oncancel}>Cancel</button>
  {/if}
</div>

<style>
  .preparing {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem 1rem;
    padding: 0.8rem 1rem;
    border-radius: 14px;
    background: var(--raised);
    font-size: 0.9rem;
  }
  .failed {
    background: rgba(192, 80, 77, 0.16);
  }
  span {
    flex: 1;
    min-width: 12rem;
  }
  progress {
    flex: 1;
    min-width: 8rem;
    accent-color: var(--accent);
  }
</style>
