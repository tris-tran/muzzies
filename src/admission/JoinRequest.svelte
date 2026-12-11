<script>
  // A knock, shown in the chat: someone wants in, and any member can let them in or turn them away.
  //   name, emoji, color, user (their id)
  //   status   'waiting' | 'in' | 'out' | 'gone'     by: who let them in / turned them away
  import Avatar from "../people/Avatar.svelte";
  import { safetyCode } from "../people/identity.js";

  let { name, emoji, color, user, status, by, onaccept, onreject } = $props();
</script>

<div class="knock" class:done={status !== "waiting"}>
  <Avatar {emoji} {color} size="1.8rem" />
  <div>
    {#if status === "waiting"}
      <strong>{name}</strong> wants to join
      <span class="soft">· safety code <code>{safetyCode(user)}</code></span>
      <div class="buttons">
        <button type="button" class="btn primary" onclick={onaccept}>Let in</button>
        <button type="button" class="btn" onclick={onreject}>Turn away</button>
      </div>
    {:else if status === "in"}
      <strong>{name}</strong> joined{#if by}, let in by {by}{/if}
    {:else if status === "out"}
      <strong>{name}</strong> was turned away{#if by}{` by ${by}`}{/if}
    {:else}
      <strong>{name}</strong> knocked, but nobody answered in time
    {/if}
  </div>
</div>

<style>
  .knock {
    display: flex;
    gap: 0.6rem;
    align-items: flex-start;
    align-self: stretch;
    padding: 0.75rem 0.85rem;
    border-radius: 14px;
    background: var(--accent-soft);
    font-size: 0.88rem;
    line-height: 1.5;
  }
  .knock.done {
    background: var(--raised);
    color: var(--soft);
    font-size: 0.82rem;
  }
  .buttons {
    display: flex;
    gap: 0.4rem;
    margin-top: 0.4rem;
  }
  .buttons .btn {
    padding: 0.3rem 0.8rem;
    font-size: 0.82rem;
  }
</style>
