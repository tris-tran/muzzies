<script>
  // The main video: the one file the host shares (see main.js).
  //   main        the room's main video { id, name, title, duration, host } (or null)
  //   host        we're the room's host (we can share, rename, replace)
  //   share       this browser's side of it (share.svelte.js): preparing, syncing, buffers, and what to do
  import Buffers from "./Buffers.svelte";
  import PickFile from "./PickFile.svelte";
  import Preparing from "./Preparing.svelte";

  let { main, host, share } = $props();

  const minutes = (s) => `${Math.round(s / 60)} min`;
</script>

<section class="main">
  {#if share.preparing}
    <Preparing {...share.preparing} oncancel={share.cancel} onclose={share.clearError} />
  {/if}

  {#if main?.id}
    <div class="row">
      <span aria-hidden="true">🎬</span>
      {#if host}
        <input
          class="name"
          value={main.name}
          maxlength="80"
          aria-label="The main video's name"
          onchange={(e) => share.rename(e.currentTarget.value)}
          onkeydown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        />
      {:else}
        <strong class="name">{main.name}</strong>
      {/if}
      <span class="soft">{minutes(main.duration)}</span>
      <button type="button" class="btn" onclick={share.enqueue}>Add to queue</button>
      {#if host}
        <PickFile title="Share another file instead" disabled={share.preparing && !share.preparing.error} onfile={share.file}>
          Replace…
        </PickFile>
      {:else}
        <button type="button" class="btn" class:primary={!share.syncing} onclick={() => share.setSyncing(!share.syncing)}>
          {#if share.syncing}Stop syncing{:else}Start syncing{/if}
        </button>
      {/if}
    </div>
    {#if share.buffers.length}
      <Buffers buffers={share.buffers} />
    {/if}
  {:else if host && !share.preparing}
    <PickFile title="One video, up to 10 GB. It's prepared in your browser first." disabled={false} onfile={share.file}>
      🎬 Share a video file
    </PickFile>
  {/if}
</section>

<style>
  .main {
    display: grid;
    gap: 0.6rem;
  }
  .main:empty {
    display: none;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--line);
    border-radius: 12px;
  }
  .name {
    flex: 1;
    min-width: 10rem;
    font-weight: 500;
  }
  input.name {
    padding: 0.35rem 0.7rem;
    font: inherit;
    font-weight: 500;
    color: var(--ink);
    background: none;
    border: 1px solid transparent;
    border-radius: 999px;
  }
  input.name:hover,
  input.name:focus {
    border-color: var(--line);
    outline: none;
  }
</style>
