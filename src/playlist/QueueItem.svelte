<script>
  // One entry of the queue: its picture (click to play it), what it is and who added it.
  //   item: { kind: 'youtube', videoId, name } | { kind: 'main', name }   (name: who added it)
  //   mainName   current: it's the one playing   onplay(), onremove()
  let { item, mainName, current, onplay, onremove } = $props();
</script>

<button type="button" class="thumb" onclick={onplay} title="Play">
  {#if item.kind === "main"}
    <span class="main-thumb" aria-hidden="true">🎬</span>
  {:else}
    <img src="https://i.ytimg.com/vi/{item.videoId}/mqdefault.jpg" alt="" loading="lazy" />
  {/if}
</button>
<span class="info">
  {#if item.kind === "main"}<strong>{mainName || "The main video"}</strong>{/if}
  <span class="soft">added by {item.name}</span>
  {#if current}<span class="now">▶ playing</span>{/if}
</span>
<button type="button" class="remove" onclick={onremove} aria-label="Remove">✕</button>

<style>
  .thumb {
    flex-shrink: 0;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
  .main-thumb,
  img {
    display: grid;
    place-items: center;
    width: 6.5rem;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 10px;
    background: var(--raised);
    font-size: 1.8rem;
  }
  /* Takes the room left, and long names wrap inside it */
  .info {
    min-width: 0;
    overflow-wrap: anywhere;
    display: grid;
    gap: 0.2rem;
    flex: 1;
    font-size: 0.85rem;
  }
  .info strong {
    font-weight: 500;
    color: var(--ink);
  }
  .now {
    color: var(--accent);
  }
  .remove {
    flex-shrink: 0;
    padding: 0.3rem 0.5rem;
    color: var(--soft);
    background: none;
    border: 0;
    cursor: pointer;
  }
  .remove:hover {
    color: var(--ink);
  }
</style>
