<script>
  // Your tiny profile: name, emoji, color. Plus your safety code, to compare with friends.
  import { paint } from "../paint.js";
  import Avatar from "./Avatar.svelte";
  import { EMOJI, COLORS } from "./profile.js";
  import { safetyCode } from "./identity.js";

  let { me, profile = $bindable() } = $props();
</script>

<div class="profile">
  <Avatar {...profile} size="3rem" />
  <div class="fields">
    <input bind:value={profile.name} maxlength="30" placeholder="Your name" aria-label="Your name" autocomplete="nickname" />
    <div class="row" role="radiogroup" aria-label="Emoji">
      {#each EMOJI as e (e)}
        <button type="button" class="pick" class:on={profile.emoji === e} onclick={() => (profile.emoji = e)} aria-label={e}>{e}</button>
      {/each}
    </div>
    <div class="row" role="radiogroup" aria-label="Color">
      {#each COLORS as c (c)}
        <button
          type="button"
          class="dot"
          class:on={profile.color === c}
          {@attach paint({ background: c })}
          onclick={() => (profile.color = c)}
          aria-label="Color {c}"
        ></button>
      {/each}
    </div>
    <p class="soft code" title="Compare this with a friend to check you're really talking to each other">
      Your safety code: <code>{safetyCode(me.id)}</code>
    </p>
  </div>
</div>

<style>
  .profile {
    display: flex;
    gap: 1rem;
    align-items: flex-start;
  }
  .fields {
    display: grid;
    gap: 0.6rem;
    flex: 1;
  }
  .fields input {
    max-width: 20rem;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }
  .pick {
    padding: 0.2rem 0.35rem;
    font-size: 1.2rem;
    line-height: 1;
    background: none;
    border: 1px solid transparent;
    border-radius: 8px;
    cursor: pointer;
  }
  .pick.on {
    border-color: var(--soft);
  }
  .dot {
    width: 1.4rem;
    height: 1.4rem;
    border: 2px solid transparent;
    border-radius: 50%;
    cursor: pointer;
  }
  .dot.on {
    border-color: var(--ink);
  }
  .code {
    margin: 0;
    font-size: 0.85rem;
  }
</style>
