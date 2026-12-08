<script>
  // The chat panel. messages: [{ id, name, emoji, color, text, mine }], and knocks
  // ({ kind: 'knock', … }, see JoinRequest) mixed in. onsend(text), onaccept(user), onreject(user)
  // shown: it's on screen (it can wait in a closed tab, see room/SidePanel)
  import JoinRequest from "../admission/JoinRequest.svelte";
  import { isMobile } from "../device.js";
  import EmojiButton from "../reactions/EmojiButton.svelte";
  import Message from "./Message.svelte";

  let { shown, messages, onsend, onaccept, onreject } = $props();
  let draft = $state("");
  let list = $state();
  let input;

  function send(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onsend(text);
    draft = "";
  }

  // Keep the newest message in view (and when it comes back from a closed tab)
  $effect(() => {
    messages.length;
    if (list && shown) list.scrollTop = list.scrollHeight;
  });
</script>

<aside class="chat" aria-label="Chat">
  <ul bind:this={list}>
    {#each messages as m (m.id)}
      {#if m.kind === "knock"}
        <li class="knock"><JoinRequest {...m} onaccept={() => onaccept(m.user)} onreject={() => onreject(m.user)} /></li>
      {:else}
        <li class:mine={m.mine}>
          <Message {...m} />
        </li>
      {/if}
    {:else}
      <li class="empty soft">Nothing said yet.</li>
    {/each}
  </ul>
  <form onsubmit={send}>
    <input bind:this={input} bind:value={draft} placeholder="Say something…" maxlength="500" aria-label="Message" />
    <!-- Phones' keyboards have their own emoji -->
    {#if !isMobile}<EmojiButton label="Emoji" side="right" onpick={(e) => ((draft += e), input.focus())}>🙂</EmojiButton>{/if}
    <button type="submit" class="btn primary" disabled={!draft.trim()} aria-label="Send">↑</button>
  </form>
</aside>

<style>
  .chat {
    display: flex;
    flex-direction: column;
    min-height: 0;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #121319;
  }
  ul {
    flex: 1;
    min-height: 0;
    margin: 0;
    padding: 0.8rem;
    list-style: none;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  li {
    display: flex;
    align-items: flex-end;
    gap: 0.4rem;
    max-width: 88%;
  }
  li.mine {
    align-self: flex-end;
  }
  li.knock {
    max-width: 100%;
    align-self: stretch;
  }
  .empty {
    align-self: center;
    margin: auto;
    font-size: 0.85rem;
  }
  form {
    display: flex;
    gap: 0.4rem;
    padding: 0.6rem 0.8rem 0.8rem;
  }
  form input {
    flex: 1;
    min-width: 0;
  }
  form button {
    width: 2.4rem;
    padding: 0;
    justify-content: center;
  }
</style>
