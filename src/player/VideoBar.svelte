<script>
  // The video's controls, built from Media Chrome's elements (they find the <media-controller>
  // around them and drive its <video>): the seek bar across the top, showing what's loaded; below,
  // play, volume, time, then picture-in-picture and fullscreen. In fullscreen the reactions bar
  // joins them (outside fullscreen it's under the player). They hide while nobody moves the mouse.
  //   reactions: see reactions/reactions.svelte.js   captions: there are subtitles (a CC button to turn them on/off)
  import ReactionBar from "../reactions/ReactionBar.svelte";

  let { reactions, captions } = $props();
  import("./media-chrome.js"); // the elements: they come alive once loaded
</script>

<media-control-bar class="track">
  <media-time-range></media-time-range>
</media-control-bar>
<media-control-bar class="buttons">
  <media-play-button></media-play-button>
  <media-mute-button></media-mute-button>
  <media-volume-range></media-volume-range>
  <media-time-display showduration></media-time-display>
  <span class="gap"></span>
  <div class="reactions"><ReactionBar recent={reactions.recent} onsend={reactions.send} side="right" /></div>
  {#if captions}<media-captions-button></media-captions-button>{/if}
  <media-pip-button></media-pip-button>
  <media-fullscreen-button></media-fullscreen-button>
</media-control-bar>

<style>
  media-control-bar {
    width: 100%;
    --media-control-background: transparent;
    --media-control-hover-background: rgba(255, 255, 255, 0.12);
    --media-primary-color: #fff;
    --media-font-family: inherit;
    --media-font-size: 0.85rem;
    --media-button-icon-height: 1.35rem;
    --media-control-padding: 0.45rem 0.6rem;
  }
  /* A soft shade behind the controls, so they read on any picture */
  .track {
    padding: 2.2rem 0.6rem 0;
    background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  }
  .buttons {
    padding: 0 0.4rem 0.3rem;
    background: rgba(0, 0, 0, 0.55);
    align-items: center;
  }
  media-time-range {
    width: 100%;
    height: 1.4rem; /* the bar is thin, the area to click isn't */
    --media-range-bar-color: var(--accent);
    --media-range-track-background: rgba(255, 255, 255, 0.22);
    --media-time-range-buffered-color: rgba(255, 255, 255, 0.4);
    --media-range-track-height: 4px;
    --media-range-thumb-background: var(--accent);
    --media-range-padding: 0.4rem 0.4rem;
  }
  media-volume-range {
    width: 6rem;
    --media-range-bar-color: #fff;
    --media-range-track-background: rgba(255, 255, 255, 0.25);
  }
  .gap {
    flex: 1;
  }
  /* The reactions bar, in fullscreen only */
  .reactions {
    display: none;
    padding: 0 0.4rem;
  }
  :global(media-controller[mediaisfullscreen]) .reactions {
    display: block;
  }
  .reactions :global(button) {
    color: #fff;
    font-size: 1.1rem;
    border-color: rgba(255, 255, 255, 0.3);
  }
</style>
