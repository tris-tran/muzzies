<script>
  // Only one tab of this browser is in a room at a time (see single.js). The room (children) shows
  // only while this tab holds it; otherwise a note, and a button to take it over.
  import { onMount } from "svelte";
  import { claimBrowser } from "./single.js";

  let { children, onleave } = $props();
  let where = $state("checking"); // 'checking' | 'here' | 'elsewhere' (another tab has it) | 'moved' (another tab took it)
  let held = null;

  async function claim(steal) {
    held = await claimBrowser({ steal, onLost: () => ((held = null), (where = "moved")) });
    where = "elsewhere";
    if (held) where = "here";
  }

  onMount(() => {
    claim(false);
    return () => held?.release();
  });
</script>

{#if where === "here"}
  {@render children()}
{:else if where !== "checking"}
  <div class="elsewhere">
    {#if where === "moved"}
      <h2>The room moved to another tab</h2>
    {:else}
      <h2>You're in a room in another tab</h2>
    {/if}
    <p class="soft">This browser can be in one room at a time.</p>
    <div class="buttons">
      <button type="button" class="btn primary" onclick={() => claim(true)}>Use it here</button>
      <button type="button" class="btn" onclick={onleave}>Back</button>
    </div>
  </div>
{/if}

<style>
  .elsewhere {
    max-width: 28rem;
    margin: 20vh auto;
    text-align: center;
  }
  h2 {
    margin: 0 0 0.4rem;
    font-weight: 500;
  }
  p {
    margin: 0 0 1.4rem;
  }
  .buttons {
    display: flex;
    gap: 0.6rem;
    justify-content: center;
  }
</style>
