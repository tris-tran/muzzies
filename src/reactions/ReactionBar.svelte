<script>
  // The reactions bar: the emoji this browser used last, and a ＋ for the full picker.
  //   recent: emoji, most recent first   onsend(emoji)   side: where the picker lines up (see EmojiPicker)
  import EmojiButton from "./EmojiButton.svelte";

  let { recent, onsend, side } = $props();
</script>

<div class="bar" aria-label="Reactions">
  {#each recent as emoji (emoji)}
    <button type="button" onclick={() => onsend(emoji)} aria-label="Send {emoji}">{emoji}</button>
  {/each}
  <EmojiButton label="More emoji" {side} onpick={onsend}>＋</EmojiButton>
</div>

<style>
  .bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.3rem;
  }
  button {
    padding: 0.25rem 0.45rem;
    font: inherit;
    font-size: 1.25rem;
    line-height: 1;
    background: none;
    border: 1px solid var(--line);
    border-radius: 999px;
    cursor: pointer;
  }
  button:hover {
    background: var(--line);
  }
  button:active {
    transform: scale(0.9);
  }
</style>
