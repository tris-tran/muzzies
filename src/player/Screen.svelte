<script>
  // The frame around the player: reactions float over the picture, and fullscreen takes the whole
  // frame (the video's own fullscreen would hide anything drawn over it).
  // A video file's controls have the reactions and fullscreen (VideoBar). YouTube's player can't be
  // changed, so it gets a strip of ours along the bottom (own): the reactions, fullscreen, and a
  // button to hide the strip (it shrinks to a small tab; remembered in this browser).
  //   reactions: see reactions/reactions.svelte.js   own: show the strip   children: the player
  import Floaters from "../reactions/Floaters.svelte";
  import ReactionBar from "../reactions/ReactionBar.svelte";
  import { storedFlag } from "../room/flag.svelte.js";

  let { reactions, own, children } = $props();
  // Phones that can't put a page element in fullscreen (iPhone) keep the player's own fullscreen
  const canFullscreen = document.fullscreenEnabled;
  const hidden = storedFlag("muzzies-strip-hidden");
  let frame;
  let full = $state(false);

  function toggle() {
    if (document.fullscreenElement) document.exitFullscreen();
    else frame.requestFullscreen();
  }
</script>

<svelte:document onfullscreenchange={() => (full = document.fullscreenElement === frame)} />

<div class="frame" class:full bind:this={frame}>
  <div class="screen">
    {@render children()}
    <Floaters floating={reactions.floating} />
  </div>
  {#if own && hidden.on}
    <div class="strip slim">
      <button
        type="button"
        class="tab"
        onclick={() => hidden.set(false)}
        aria-label="Show the reactions bar"
        title="Show the reactions bar"
      >
        😊 ⌃
      </button>
    </div>
  {:else if own}
    <div class="strip">
      <ReactionBar recent={reactions.recent} onsend={reactions.send} side="left" />
      <span class="gap"></span>
      {#if canFullscreen}
        <button type="button" class="icon" onclick={toggle} aria-label="Fullscreen" title="Fullscreen (with reactions)">⛶</button>
      {/if}
      <button type="button" class="icon" onclick={() => hidden.set(true)} aria-label="Hide the reactions bar" title="Hide this bar">
        ⌄
      </button>
    </div>
  {/if}
</div>

<style>
  .frame {
    display: flex;
    flex-direction: column;
    border-radius: 14px;
    background: #000;
    overflow: hidden;
  }
  .screen {
    position: relative;
    container-type: size;
    aspect-ratio: 16 / 9;
    display: grid;
    place-items: center;
  }
  .screen > :global(*) {
    grid-area: 1 / 1;
  }
  /* Fullscreen: the picture takes what the strip leaves */
  .full {
    border-radius: 0;
  }
  .full .screen {
    flex: 1;
    aspect-ratio: auto;
  }
  .strip {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.45rem 0.6rem;
    background: #121319;
    border-top: 1px solid var(--line);
  }
  .strip.slim {
    justify-content: flex-end;
    padding: 0.1rem 0.6rem;
  }
  .gap {
    flex: 1;
  }
  .icon,
  .tab {
    padding: 0.2rem 0.55rem;
    font: inherit;
    font-size: 1.1rem;
    line-height: 1;
    color: var(--soft);
    background: none;
    border: 1px solid var(--line);
    border-radius: 8px;
    cursor: pointer;
  }
  .tab {
    font-size: 0.8rem;
    border: 0;
  }
  .icon:hover,
  .tab:hover {
    color: var(--ink);
    background: var(--line);
  }
</style>
