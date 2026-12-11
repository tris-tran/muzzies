<script>
  // The queue: YouTube videos anyone adds, and the main video when someone queues it. Pick one to
  // play it; it moves on to the next one by itself.
  //   items: [{ id, kind: 'youtube', videoId, name } | { id, kind: 'main', name }]   (name: who added it)
  //   mainName: the main video's name   current: id of the entry playing
  //   onadd(videoId), onplay(item), onremove(item)
  import { youtubeId } from "../player/youtube.js";
  import QueueItem from "./QueueItem.svelte";

  let { items, mainName, current, onadd, onplay, onremove } = $props();
  let url = $state("");
  let id = $derived(youtubeId(url));

  function add(event) {
    event.preventDefault();
    if (!id) return;
    onadd(id);
    url = "";
  }
</script>

<section aria-label="Queue">
  <form onsubmit={add}>
    <input bind:value={url} placeholder="Paste a YouTube link" aria-label="YouTube link" />
    <button type="submit" class="btn" disabled={!id}>Add</button>
  </form>
  {#if items.length}
    <ol>
      {#each items as item (item.id)}
        <li class:current={item.id === current}>
          <QueueItem {item} {mainName} current={item.id === current} onplay={() => onplay(item)} onremove={() => onremove(item)} />
        </li>
      {/each}
    </ol>
  {/if}
</section>

<style>
  form {
    display: flex;
    gap: 0.6rem;
  }
  form input {
    flex: 1;
    min-width: 0;
  }
  ol {
    display: grid;
    gap: 0.4rem;
    margin: 0.8rem 0 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 0.8rem;
    padding: 0.35rem;
    border-radius: 14px;
    transition: background 0.15s;
  }
  li.current {
    background: var(--accent-soft);
  }
  li:hover {
    background: var(--raised);
  }
</style>
