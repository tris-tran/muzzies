<script>
  // A proposal's links, by site name. A YouTube one can go straight into the room's queue.
  //   links: [url] (checked: http/https only)   onqueue(videoId)
  import { youtubeId } from "../player/youtube.js";

  let { links, onqueue } = $props();
  const site = (url) => new URL(url).hostname.replace(/^www\./, "");
</script>

{#if links.length}
  <ul class="links">
    {#each links as url, i (i)}
      <li>
        <a href={url} target="_blank" rel="noopener noreferrer" title={url}>↗ {site(url)}</a>
        {#if youtubeId(url)}
          <button type="button" class="queue" title="Add this video to the room's queue" onclick={() => onqueue(youtubeId(url))}>
            ＋ Queue
          </button>
        {/if}
      </li>
    {/each}
  </ul>
{/if}

<style>
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    min-width: 0;
    border-radius: 10px;
    background: var(--raised);
    overflow: hidden;
    font-size: 0.82rem;
  }
  a,
  .queue {
    padding: 0.25rem 0.7rem;
  }
  a {
    min-width: 0;
    overflow: hidden;
    color: var(--ink);
    text-decoration: none;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  a:hover {
    background: var(--hover);
  }
  .queue {
    color: var(--accent);
    background: none;
    border: 0;
    border-left: 1px solid var(--line);
    font: inherit;
    cursor: pointer;
  }
  .queue:hover {
    background: var(--hover);
  }
</style>
