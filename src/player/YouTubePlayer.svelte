<script>
  // A YouTube video that shows what the room says (see follow.js and playback.js).
  //   target()   where the room says it should be now   version: changes whenever the room's state does
  //   onchange({ playing, at }) when the person here plays, pauses or jumps; onended() at the end
  import { onMount } from "svelte";
  import { loadYouTube } from "./youtube.js";
  import { follower } from "./follow.js";

  let { videoId, target, version, onchange, onended } = $props();
  const BUFFERING = 3;
  const LOADING_MS = 4000; // longer than this "buffering" is YouTube stuck (it is after a seek while paused)
  let bufferingSince = 0;
  let el; // the API swaps it for its iframe
  let player = null;
  let ready = $state(false);
  let f = null;

  // The room's state changed: catch up right away
  $effect(() => {
    version;
    if (ready) f.check(true);
  });

  function onStateChange(e) {
    if (e.data === BUFFERING) bufferingSince = Date.now();
    if (e.data === 0) return onended?.();
    if (e.data === 1 || e.data === 2) f?.local(e.data === 1);
  }

  onMount(() => {
    let gone = false;
    let stopChecking = null;
    loadYouTube().then((YT) => {
      if (gone) return;
      player = new YT.Player(el, {
        videoId,
        width: "100%",
        height: "100%",
        // No YouTube fullscreen button where the frame has its own (Screen.svelte): reactions show over that
        playerVars: { playsinline: 1, rel: 0, fs: Number(!document.fullscreenEnabled), start: Math.floor(target().at) },
        events: {
          onReady: () => {
            // YouTube only plays at a few fixed speeds, so no gentle catching up: it jumps instead
            f = follower(
              {
                time: () => player.getCurrentTime(),
                playing: () => player.getPlayerState() === 1,
                // Loading while it should play: let it, for a while. (After a seek while paused YouTube
                // can sit in "buffering" for good: then it's stuck, not busy, and gets told to play.)
                busy: () => player.getPlayerState() === BUFFERING && target().playing && Date.now() - bufferingSince < LOADING_MS,
                play: () => player.playVideo(),
                pause: () => player.pauseVideo(),
                seek: (t) => player.seekTo(t, true),
              },
              { target, onchange, drift: 2 },
            );
            stopChecking = f.start();
            ready = true;
          },
          onStateChange,
        },
      });
    });
    return () => {
      gone = true;
      stopChecking?.();
      player?.destroy();
    };
  });
</script>

<div class="yt"><div bind:this={el}></div></div>

<style>
  .yt,
  .yt :global(iframe) {
    width: 100%;
    height: 100%;
    border: 0;
  }
</style>
