<script>
  // Chat only: no player, for a phone next to the big screen. What's on, the reactions, and the
  // same side panel as beside the player (chat and queue tabs), filling the page.
  //   queue: playlist/queue.svelte.js   pb: player/playback.js   shared: the room's state (live.svelte.js)
  //   reactions: reactions/reactions.svelte.js
  //   chat(shown): the chat (a snippet)   said: how many messages it has
  import NowPlaying from "../player/NowPlaying.svelte";
  import ReactionBar from "../reactions/ReactionBar.svelte";
  import SidePanel from "./SidePanel.svelte";

  let { queue, pb, shared, reactions, chat, said } = $props();
</script>

<main class="chat-only">
  <NowPlaying title={queue.nowTitle} playing={!!shared.player.value.playing} target={pb.target} />
  <ReactionBar recent={reactions.recent} onsend={reactions.send} side="left" />
  <SidePanel {said} {chat} {queue} mainName={shared.main.value.name} />
</main>

<style>
  .chat-only {
    display: grid;
    grid-template-rows: auto auto 1fr;
    gap: 1rem;
    max-width: 40rem;
    height: calc(100vh - 12rem);
    min-height: 24rem;
    margin: 0 auto;
    padding-bottom: 1rem;
  }
  .chat-only > :global(.side) {
    min-height: 0;
  }
</style>
