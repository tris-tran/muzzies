<script>
  // What people say about a proposal, oldest first, and a box to add to it.
  //   comments: [{ id, text, by, removable }]   oncomment(text)   onremove(id)
  import Avatar from "../people/Avatar.svelte";

  let { comments, oncomment, onremove } = $props();
  let text = $state("");

  function say(event) {
    event.preventDefault();
    if (!text.trim()) return;
    oncomment(text);
    text = "";
  }
</script>

<div class="comments">
  {#each comments as c (c.id)}
    <p class="comment">
      <Avatar emoji={c.by.emoji} color={c.by.color} size="1.4rem" />
      <span class="text"><strong>{c.by.name}</strong> {c.text}</span>
      {#if c.removable}<button type="button" class="remove" aria-label="Remove this comment" onclick={() => onremove(c.id)}>✕</button>{/if}
    </p>
  {/each}
  <form onsubmit={say}>
    <input bind:value={text} placeholder="Say something about it…" maxlength="500" aria-label="Comment" />
    <button type="submit" class="btn" disabled={!text.trim()}>Comment</button>
  </form>
</div>

<style>
  .comments {
    display: grid;
    grid-template-columns: minmax(0, 1fr); /* no wider than the card */
    gap: 0.5rem;
  }
  .comment {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    margin: 0;
    font-size: 0.88rem;
  }
  .text {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .remove {
    padding: 0 0.3rem;
    color: var(--soft);
    background: none;
    border: 0;
    cursor: pointer;
  }
  form {
    display: flex;
    gap: 0.4rem;
  }
  form input {
    flex: 1;
    min-width: 0;
  }
</style>
