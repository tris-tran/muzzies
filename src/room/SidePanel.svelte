<script>
  // The room's side: the chat and the queue, a tab each. Only the open one shows, but both stay
  // there, so a half-typed message or link isn't lost. The chat's tab says what's new while closed.
  // Beside the player, and the whole page in chat-only mode.
  //   said: how many messages the chat has (knocks included)   chat(shown): the chat (a snippet)
  //   queue: playlist/queue.svelte.js   mainName: the main video's name (for its queue entries)
  import Playlist from "../playlist/Playlist.svelte";

  let { said, chat, queue, mainName } = $props();
  let tab = $state("chat");
  let seen = $state(0); // messages there were when we left the chat
  const unread = $derived(tab === "queue" && said - seen);

  function show(name) {
    if (tab === "chat") seen = said;
    tab = name;
  }
</script>

<aside class="side">
  <div class="tabs" role="tablist" aria-label="Chat and queue">
    <button type="button" role="tab" aria-selected={tab === "chat"} onclick={() => show("chat")}>
      Chat{#if unread > 0}<span class="badge" aria-label="{unread} new">{unread}</span>{/if}
    </button>
    <button type="button" role="tab" aria-selected={tab === "queue"} onclick={() => show("queue")}>
      Queue{#if queue.items.length}<span class="count">{queue.items.length}</span>{/if}
    </button>
  </div>
  <div class="panel" role="tabpanel" aria-label="Chat" hidden={tab !== "chat"}>{@render chat(tab === "chat")}</div>
  <div class="panel queue" role="tabpanel" aria-label="Queue" hidden={tab !== "queue"}>
    <Playlist
      items={queue.items}
      {mainName}
      current={queue.item?.id}
      onadd={queue.addYouTube}
      onplay={queue.play}
      onremove={queue.remove}
    />
  </div>
</aside>

<style>
  .side {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-height: 0;
  }
  .tabs {
    display: flex;
    gap: 0.3rem;
  }
  [role="tab"] {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.9rem;
    color: var(--soft);
    background: none;
    border: 1px solid transparent;
    border-radius: 999px;
    font: inherit;
    cursor: pointer;
  }
  [role="tab"][aria-selected="true"] {
    color: var(--ink);
    border-color: var(--line);
    background: #121319;
  }
  .badge,
  .count {
    min-width: 1.3rem;
    padding: 0 0.35rem;
    border-radius: 999px;
    font-size: 0.75rem;
    line-height: 1.3rem;
    text-align: center;
    background: var(--line);
  }
  .badge {
    color: #111;
    background: var(--accent);
  }
  .panel {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
  }
  .panel[hidden] {
    display: none;
  }
  .panel > :global(.chat) {
    flex: 1;
  }
  .queue {
    padding: 0.8rem;
    overflow: hidden auto;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #121319;
  }
</style>
