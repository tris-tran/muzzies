<script>
  // One proposed movie: its trailer (click to watch), its title, who proposed it, its links, the likes and dislikes (ours lit up:
  // click it again to take it back), and its comments (open on demand). Anyone can edit it (✎).
  //   p: see proposals.svelte.js   onvote(1 | -1)   onedit()   onremove()   oncomment(text)   onremovecomment(id)   onqueue(videoId)
  import Avatar from "../people/Avatar.svelte";
  import Comments from "./Comments.svelte";
  import Links from "./Links.svelte";
  import Trailer from "./Trailer.svelte";

  let { p, onvote, onedit, onremove, oncomment, onremovecomment, onqueue } = $props();
  let open = $state(false);
</script>

<article class="proposal">
  {#if p.trailer}<Trailer videoId={p.trailer} title={p.title} {onqueue} />{/if}
  <header>
    <h3>{p.title}</h3>
    <button type="button" class="icon" aria-label="Edit {p.title}" title="Edit" onclick={onedit}>✎</button>
    {#if p.removable}<button type="button" class="icon" aria-label="Remove {p.title}" title="Remove" onclick={onremove}>✕</button>{/if}
  </header>
  <p class="by soft">
    <Avatar emoji={p.by.emoji} color={p.by.color} size="1.2rem" /> proposed by {p.by.name}
    {#if p.edited}<span>· edited by {p.edited.by.name}</span>{/if}
  </p>
  <Links links={p.links} {onqueue} />
  <div class="actions">
    <button type="button" class="vote" class:on={p.vote === 1} aria-pressed={p.vote === 1} onclick={() => onvote(1)}>👍 {p.likes}</button>
    <button type="button" class="vote" class:on={p.vote === -1} aria-pressed={p.vote === -1} onclick={() => onvote(-1)}>
      👎 {p.dislikes}
    </button>
    <button type="button" class="vote" aria-expanded={open} onclick={() => (open = !open)}>💬 {p.comments.length}</button>
  </div>
  {#if open}<Comments comments={p.comments} {oncomment} onremove={onremovecomment} />{/if}
</article>

<style>
  .proposal {
    display: grid;
    grid-template-columns: minmax(0, 1fr); /* as wide as the card: what's in it fits (wraps), not the other way */
    gap: 0.7rem;
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius);
    background: var(--surface);
  }
  header {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
  }
  h3 {
    flex: 1;
    min-width: 0;
    margin: 0;
    font-size: 1.05rem;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .by {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
    margin: 0;
    font-size: 0.82rem;
  }
  .actions {
    display: flex;
    gap: 0.4rem;
  }
  .vote {
    padding: 0.35rem 0.75rem;
    color: var(--ink);
    background: var(--raised);
    border: 0;
    border-radius: 10px;
    font: inherit;
    font-size: 0.85rem;
    cursor: pointer;
  }
  .vote:hover,
  .icon:hover {
    color: var(--ink);
    background: var(--hover);
  }
  .vote.on {
    color: var(--accent);
    background: var(--accent-soft);
  }
  .icon {
    padding: 0.2rem 0.45rem;
    color: var(--soft);
    background: none;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
  }
</style>
