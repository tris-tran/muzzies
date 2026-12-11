<script>
  // Who belongs to the room. people: [{ id, name, emoji, color, online, verified, host, me, ping }]
  // Click someone to see their safety code. Others online show how their connection is doing.
  import Avatar from "./Avatar.svelte";
  import { safetyCode } from "./identity.js";
  import Ping from "./Ping.svelte";

  let { people } = $props();
  let open = $state(null); // id
  let shown = $derived(people.find((p) => p.id === open));
  const toggle = (id) => (open = open !== id && id);
</script>

<div class="people">
  <ul>
    {#each people as p (p.id)}
      <li>
        <button type="button" class:offline={!p.online} class:on={open === p.id} onclick={() => toggle(p.id)}>
          <Avatar {...p} size="1.5rem" />
          {p.name}{#if p.host}<span title="Host"> 👑</span>{/if}
          {#if p.online && !p.me}<Ping ping={p.ping} />{/if}
        </button>
      </li>
    {/each}
  </ul>
  {#if shown}
    <div class="card">
      <Avatar {...shown} size="2.4rem" />
      <div>
        <strong>
          {shown.name}{#if shown.me}&nbsp;(you){/if}
        </strong>
        <p>Safety code: <code>{safetyCode(shown.id)}</code></p>
        <p class="soft">
          {#if shown.me}
            Read this to a friend so they can check it's you.
          {:else if shown.verified}
            ✓ Connected now, and proved they hold this code's key. Compare the code with them over a call or message to be sure it's them.
          {:else}
            Not connected right now.
          {/if}
        </p>
      </div>
    </div>
  {/if}
</div>

<style>
  .people {
    max-width: 90rem;
    margin: 0 auto 1rem;
  }
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  ul button {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.25rem 0.75rem 0.25rem 0.25rem;
    font: inherit;
    font-size: 0.85rem;
    color: var(--ink);
    background: var(--surface);
    border: 0;
    border-radius: 999px;
    cursor: pointer;
    transition: background 0.15s;
  }
  ul button.offline {
    opacity: 0.45;
  }
  .card {
    display: flex;
    gap: 0.8rem;
    margin-top: 0.6rem;
    padding: 1rem 1.1rem;
    border-radius: 14px;
    background: var(--surface);
    font-size: 0.85rem;
  }
  .card p {
    margin: 0.3rem 0 0;
  }
  ul button:hover,
  ul button.on {
    background: var(--raised);
  }
</style>
