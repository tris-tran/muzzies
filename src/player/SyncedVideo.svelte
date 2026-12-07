<script>
  // A <video> that shows what the room says (see follow.js and playback.js): play, pause or jump here
  // and everyone follows; drift away (loading, a slow computer) and it comes back by itself. Where the
  // video comes from is up to attach(video, onError) → stop(): the host plays its prepared file,
  // viewers feed it from the host.
  //   target()   where the room says it should be now   version: changes whenever the room's state does
  //   onstatus({ ahead, waiting }) every second: seconds ready past where we are, and whether it's stuck loading
  import { onMount } from "svelte";
  import VideoBar from "./VideoBar.svelte";
  import { follower } from "./follow.js";

  let { attach, target, version, reactions, onchange, onended, onstatus } = $props();
  let video;
  let ready = $state(false);
  let needsTap = $state(false); // the browser wouldn't start it without a click
  let error = $state("");
  let f = null;
  // Fullscreen takes the player's frame (once the element is defined: set before, it wouldn't stick)
  const fullscreenFrame = (el) => {
    customElements.whenDefined("media-controller").then(() => (el.fullscreenElement = el.closest(".frame")));
  };

  onMount(() => {
    f = follower(
      {
        time: () => video.currentTime,
        playing: () => !video.paused,
        // Jumping or waiting for data while playing: let it finish
        busy: () => video.seeking || (!video.paused && video.readyState < 3),
        play: () =>
          video.play().then(
            () => (needsTap = false),
            () => (needsTap = true),
          ),
        pause: () => video.pause(),
        seek: (t) => (video.currentTime = t),
        rate: () => video.playbackRate,
        setRate: (rate) => video.playbackRate !== rate && (video.playbackRate = rate),
      },
      { target, onchange, drift: 1 },
    );
    const stopAttach = attach(video, (err) => (error = err.message));
    const stopChecking = f.start();
    const statusTimer = setInterval(() => onstatus?.(status()), 1000);
    return () => {
      clearInterval(statusTimer);
      stopChecking();
      stopAttach?.();
    };
  });

  function status() {
    const t = video.currentTime;
    const b = video.buffered;
    let ahead = 0;
    for (let i = 0; i < b.length; i++) if (b.start(i) <= t + 0.3 && t < b.end(i)) ahead = b.end(i) - t;
    return { ahead, waiting: !video.paused && video.readyState < 3 };
  }

  // The room's state changed: catch up right away
  $effect(() => {
    version;
    if (ready) f.check(true);
  });
</script>

<!-- Media Chrome's controller around a plain <video>: our controls (VideoBar), its keyboard shortcuts.
     Fullscreen takes the whole player frame, so the reactions float there too. -->
<media-controller class="player" autohide="2" {@attach fullscreenFrame}>
  <video
    slot="media"
    bind:this={video}
    onloadedmetadata={() => (ready = true)}
    playsinline
    onplay={() => f?.local(true)}
    onpause={() => !video.ended && f?.local(false)}
    onseeked={() => ready && f?.check(false)}
    {onended}
  ></video>
  <media-loading-indicator slot="centered-chrome" noautohide></media-loading-indicator>
  <VideoBar {reactions} />
</media-controller>
{#if needsTap}
  <button type="button" class="btn primary tap" onclick={() => video.play().then(() => (needsTap = false))}>Tap to watch</button>
{/if}
{#if error}<p class="error">{error}</p>{/if}

<style>
  .player,
  video {
    width: 100%;
    height: 100%;
    background: #000;
  }
  .tap {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
  }
  .error {
    position: absolute;
    top: 0.8rem;
    left: 0.8rem;
    margin: 0;
    padding: 0.3rem 0.8rem;
    border-radius: 999px;
    background: rgba(120, 20, 20, 0.85);
    font-size: 0.82rem;
  }
</style>
