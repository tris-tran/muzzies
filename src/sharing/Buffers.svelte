<script>
  // Who's syncing the main video, and how much of it each one has ready.
  //   buffers: [{ id, name, emoji, color, ahead, waiting }]
  import Avatar from "../people/Avatar.svelte";

  let { buffers } = $props();
</script>

<ul aria-label="Who's syncing">
  {#each buffers as b (b.id)}
    <li>
      <Avatar {...b} size="1.3rem" />
      {b.name}
      <span class="soft">
        {#if b.waiting}loading…{:else}{Math.round(b.ahead)} s ready{/if}
      </span>
    </li>
  {/each}
</ul>

<style>
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1rem;
    margin: 0;
    padding: 0 0.4rem;
    list-style: none;
    font-size: 0.82rem;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }
</style>
