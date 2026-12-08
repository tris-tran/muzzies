<script>
  // The screen: whatever the room's player says is on.
  //   item      the room's player item (or null): { kind: 'youtube', videoId } | { kind: 'main' }
  //   main      the room's main video { name, … } (for kind 'main')
  //   target()  where the room says the video should be now (see playback.js)
  //   version   changes whenever the room's player state does
  //   local     we're the host and have the main video prepared here
  //   source    for everyone else: a fetcher for the host's pieces (null while the host is away)
  //   syncing   viewers load the main video only once they choose to (onsync)
  //   gone      we're the host, but the prepared copy isn't here anymore
  //   onstatus  how much of the main video is ready (viewers, see SyncedVideo)
  //   reactions the floating emoji over it (see reactions/)
  import { preparedFile } from "../sharing/store.js";
  import { feed } from "../sharing/feed.js";
  import Screen from "./Screen.svelte";
  import YouTubePlayer from "./YouTubePlayer.svelte";
  import SyncedVideo from "./SyncedVideo.svelte";

  let { item, main, target, version, local, source, syncing, gone, sharer, reactions, onchange, onended, onstatus, onsync } = $props();

  /** The host: play the prepared file straight from storage */
  function fromStorage(video) {
    let url = null;
    let stopped = false;
    preparedFile().then((file) => {
      if (stopped) return;
      url = URL.createObjectURL(file);
      video.src = url;
    });
    return () => {
      stopped = true;
      if (url) URL.revokeObjectURL(url);
    };
  }
  /** Everyone else: piece by piece from the host */
  const fromHost = (video, onError) => feed(video, source, { onError });
</script>

<Screen {reactions} own={item?.kind === "youtube"}>
  {#if item?.kind === "youtube"}
    {#key item.id}
      <YouTubePlayer videoId={item.videoId} {target} {version} {onchange} {onended} />
    {/key}
  {:else if item?.kind === "main" && local}
    {#key main?.id}
      <SyncedVideo attach={fromStorage} subtitles={main?.subtitles} {target} {version} {reactions} {onchange} {onended} />
    {/key}
  {:else if item?.kind === "main" && gone}
    <p class="empty soft">The prepared copy of {main?.name} isn’t in this browser anymore.<br />Share the file again.</p>
  {:else if item?.kind === "main" && !syncing}
    <div class="empty">
      <p class="soft">{main?.name} is playing from {sharer || "the host"}’s browser.</p>
      <button type="button" class="btn primary" onclick={() => onsync(true)}>Start syncing</button>
    </div>
  {:else if item?.kind === "main" && source}
    {#key `${main?.id}/${source.peer}`}
      <SyncedVideo attach={fromHost} subtitles={main?.subtitles} {target} {version} {reactions} {onchange} {onended} {onstatus} />
    {/key}
  {:else if item?.kind === "main"}
    <p class="empty soft">
      {main?.name} is shared from {sharer || "the host"}’s browser.<br />Waiting for {sharer || "the host"} to be here…
    </p>
  {:else}
    <p class="empty soft">Nothing playing.<br />Add a YouTube link below.</p>
  {/if}
</Screen>

<style>
  div.empty {
    display: grid;
    justify-items: center;
    gap: 0.4rem;
  }
  .empty p {
    margin: 0;
  }
  .empty {
    margin: 0;
    padding: 1rem;
    text-align: center;
    line-height: 1.6;
  }
</style>
