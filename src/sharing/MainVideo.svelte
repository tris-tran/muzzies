<script>
  // The main video: the one file the host shares (see main.js).
  //   main        the room's main video { id, name, title, duration, host } (or null)
  //   host        we're the room's host (we can share, rename, replace)
  //   share       this browser's side of it (share.svelte.js): preparing, syncing, buffers, and what to do
  import Buffers from "./Buffers.svelte";
  import MainName from "./MainName.svelte";
  import PickFile from "./PickFile.svelte";
  import Preparing from "./Preparing.svelte";
  import Subtitles from "./Subtitles.svelte";

  let { main, host, share } = $props();

  const VIDEO = "video/*,.mkv";
  const minutes = (s) => `${Math.round(s / 60)} min`;
</script>

<section class="main">
  {#if share.preparing}
    <Preparing {...share.preparing} oncancel={share.cancel} onclose={share.clearError} />
  {/if}

  {#if main?.id}
    <div class="row">
      <span aria-hidden="true">🎬</span>
      <MainName name={main.name} {host} onrename={share.rename} />
      <span class="soft">{minutes(main.duration)}</span>
      <button type="button" class="btn" onclick={share.enqueue}>Add to queue</button>
      {#if host}
        <PickFile
          accept={VIDEO}
          title="Share another file instead"
          disabled={share.preparing && !share.preparing.error}
          onfile={share.file}
        >
          Replace…
        </PickFile>
      {:else}
        <button type="button" class="btn" class:primary={!share.syncing} onclick={() => share.setSyncing(!share.syncing)}>
          {#if share.syncing}Stop syncing{:else}Start syncing{/if}
        </button>
      {/if}
    </div>
    <Subtitles subtitles={main.subtitles} {host} {share} />
    {#if share.buffers.length}
      <Buffers buffers={share.buffers} />
    {/if}
  {:else if host && !share.preparing}
    <PickFile accept={VIDEO} title="One video, up to 10 GB. It's prepared in your browser first." disabled={false} onfile={share.file}>
      🎬 Share a video file
    </PickFile>
  {/if}
</section>

<style>
  .main {
    display: grid;
    gap: 0.7rem;
    padding: 0.9rem 1.1rem;
    border-radius: var(--radius);
    background: var(--surface);
  }
  .main:empty {
    display: none;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;
  }
</style>
