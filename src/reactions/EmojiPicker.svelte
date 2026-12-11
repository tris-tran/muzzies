<script>
  // The full emoji picker (emoji-picker-element), loaded the first time it opens. Its emoji list is
  // served by this site (emoji-picker-element-data), not fetched from anywhere else. On a computer
  // it pops up by its button; on a phone it's a sheet along the bottom of the screen.
  //   onpick(emoji)   side: 'left' | 'right' (which edge of the button it lines up with, on a computer)
  import dataSource from "emoji-picker-element-data/en/emojibase/data.json?url";
  import { on } from "svelte/events";
  import { isMobile } from "../device.js";

  let { onpick, side } = $props();
  let ready = $state(false);
  import("emoji-picker-element").then(() => (ready = true));
  const listen = (el) => on(el, "emoji-click", (e) => onpick(e.detail.unicode));
</script>

{#if ready}
  <div class="picker" class:sheet={isMobile} class:right={side === "right"}>
    <emoji-picker class="dark" data-source={dataSource} {@attach listen}></emoji-picker>
  </div>
{/if}

<style>
  .picker {
    position: absolute;
    bottom: calc(100% + 0.5rem);
    left: 0;
    z-index: 20;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  }
  .picker.right {
    left: auto;
    right: 0;
  }
  /* .dark: the picker's own dark theme (this site is dark, whatever the system says) */
  emoji-picker.dark {
    --background: var(--raised);
  }
  emoji-picker {
    --num-columns: 8;
    --emoji-size: 1.4rem;
    height: 20rem;
    max-width: calc(100vw - 2rem);
  }
  /* Phones: a sheet along the bottom, as wide as the screen */
  .picker.sheet {
    position: fixed;
    inset: auto 0 0 0;
    border-radius: 16px 16px 0 0;
  }
  .sheet emoji-picker {
    --num-columns: 8;
    --emoji-size: 1.7rem;
    width: 100%;
    max-width: none;
    height: 45vh;
  }
</style>
