<script>
  // The main video's subtitles, under its card: the host adds them (one .srt file), replaces or
  // removes them; everyone sees there are some (each turns them on or off in the player: CC).
  //   subtitles: { name, text } or nothing   host: we're the room's host
  //   share: sharing/share.svelte.js (addSubtitles, removeSubtitles, subtitlesError)
  import PickFile from "./PickFile.svelte";

  let { subtitles, host, share } = $props();
  const ACCEPT = ".srt,.vtt";
</script>

{#if subtitles || host}
  <div class="subtitles">
    <span class="cc" aria-hidden="true">CC</span>
    {#if subtitles}
      <span class="name">Subtitles: {subtitles.name}</span>
      {#if host}
        <PickFile accept={ACCEPT} title="Use another subtitles file" disabled={false} onfile={share.addSubtitles}>Replace…</PickFile>
        <button type="button" class="remove" aria-label="Remove the subtitles" onclick={share.removeSubtitles}>✕</button>
      {/if}
    {:else}
      <span class="name soft">No subtitles</span>
      <PickFile accept={ACCEPT} title="One .srt file, in one language" disabled={false} onfile={share.addSubtitles}>
        Add subtitles…
      </PickFile>
    {/if}
  </div>
{/if}
{#if share.subtitlesError}<p class="error">{share.subtitlesError}</p>{/if}

<style>
  .subtitles {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    padding: 0 0.8rem;
    font-size: 0.88rem;
  }
  .cc {
    padding: 0.05rem 0.3rem;
    border: 1px solid currentColor;
    border-radius: 4px;
    font-size: 0.7rem;
    font-weight: 600;
  }
  .name {
    flex: 1;
    min-width: 8rem;
  }
  .remove {
    padding: 0.3rem 0.5rem;
    color: var(--soft);
    background: none;
    border: 0;
    cursor: pointer;
  }
  .remove:hover {
    color: var(--ink);
  }
  .error {
    margin: 0;
    padding: 0 0.8rem;
    color: #f08a8a;
    font-size: 0.85rem;
  }
</style>
