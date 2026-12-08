<script>
  // The room's main screen, three panels: the player, the main video's card under it, and beside
  // them the chat and the queue (a tab each), as tall as the player: what's in them scrolls.
  //   queue: playlist/queue.svelte.js   share: sharing/share.svelte.js   pb: player/playback.js
  //   main: the doc's main video   player: the doc's player state   host: we're the room's host
  //   reactions: reactions/reactions.svelte.js   chat(shown): the chat panel (a snippet)   said: its messages
  import Player from "../player/Player.svelte";
  import ReactionBar from "../reactions/ReactionBar.svelte";
  import MainVideo from "../sharing/MainVideo.svelte";
  import SidePanel from "./SidePanel.svelte";

  let { queue, share, pb, main, player, host, reactions, chat, said } = $props();
</script>

<main class="room">
  <div class="stage">
    <Player
      item={queue.item}
      {main}
      target={pb.target}
      version={player}
      local={share.local}
      source={share.source}
      syncing={share.syncing}
      gone={share.gone}
      sharer={share.sharer}
      {reactions}
      onchange={pb.set}
      onended={queue.next}
      onstatus={share.status}
      onsync={share.setSyncing}
    />
    <!-- (YouTube has the reactions in a strip of its own, see player/Screen) -->
    {#if queue.item?.kind !== "youtube"}<ReactionBar recent={reactions.recent} onsend={reactions.send} side="left" />{/if}
  </div>
  <SidePanel {said} {chat} {queue} mainName={main.name} />
  <div class="card"><MainVideo {main} {host} {share} /></div>
</main>

<style>
  .room {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 23rem;
    align-items: start;
    gap: 1rem;
    max-width: 90rem;
    margin: 0 auto;
    padding-bottom: 3rem;
  }
  .stage {
    display: grid;
    gap: 1rem;
  }
  /* Beside the player, and exactly as tall: the stage sets the row's height, not the side panel */
  .room > :global(.side) {
    align-self: stretch;
    height: 0;
    min-height: max(100%, 24rem);
  }
  .card {
    grid-column: 1;
  }
  @media (max-width: 980px) {
    .room {
      grid-template-columns: minmax(0, 1fr);
    }
    .room > :global(.side) {
      height: 28rem;
      min-height: 0;
    }
  }
</style>
