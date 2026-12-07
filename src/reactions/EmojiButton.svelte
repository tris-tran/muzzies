<script>
  // A button that opens the emoji picker; clicking elsewhere or Escape closes it.
  //   label (for screen readers)   side: see EmojiPicker   onpick(emoji)   children: the button's face
  import { on } from "svelte/events";
  import EmojiPicker from "./EmojiPicker.svelte";

  let { label, side, onpick, children } = $props();
  let open = $state(false);
  let box;

  $effect(() => {
    if (!open) return;
    const stopAway = on(document, "pointerdown", (e) => !box.contains(e.target) && (open = false));
    const stopEscape = on(document, "keydown", (e) => e.key === "Escape" && (open = false));
    return () => (stopAway(), stopEscape());
  });

  function pick(emoji) {
    open = false;
    onpick(emoji);
  }
</script>

<span class="box" bind:this={box}>
  <button type="button" class="face" aria-expanded={open} aria-label={label} onclick={() => (open = !open)}>{@render children()}</button>
  {#if open}<EmojiPicker onpick={pick} {side} />{/if}
</span>

<style>
  .box {
    position: relative;
    display: inline-flex;
  }
  .face {
    padding: 0.25rem 0.5rem;
    font: inherit;
    font-size: 1.15rem;
    line-height: 1;
    color: var(--soft);
    background: none;
    border: 1px solid var(--line);
    border-radius: 999px;
    cursor: pointer;
  }
  .face:hover {
    color: var(--ink);
    background: var(--line);
  }
</style>
