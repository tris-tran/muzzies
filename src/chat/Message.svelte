<script>
  // One chat message: { name, emoji, color, text, mine }. Others' come with their avatar and name.
  import Avatar from "../people/Avatar.svelte";

  let { name, emoji, color, text, mine } = $props();
</script>

{#if !mine}<Avatar {emoji} {color} size="1.6rem" />{/if}
<div class="bubble" class:mine>
  {#if !mine}<b>{name}</b>{/if}{text}
</div>

<style>
  .bubble {
    padding: 0.4rem 0.75rem;
    border-radius: 14px 14px 14px 4px;
    background: #1f2129;
    font-size: 0.92rem;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  .bubble.mine {
    border-radius: 14px 14px 4px 14px;
    background: var(--accent);
    color: #1a1408;
  }
  b {
    display: block;
    font-size: 0.72rem;
    font-weight: 500;
    opacity: 0.7;
  }
</style>
