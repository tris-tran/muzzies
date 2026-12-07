<script>
  // The room's main screen: the player, the main video's card and the queue, with the chat beside.
  //   queue: playlist/queue.svelte.js   share: sharing/share.svelte.js   pb: player/playback.js
  //   main: the doc's main video   player: the doc's player state   host: we're the room's host
  //   reactions: reactions/reactions.svelte.js   chat: the chat panel (a snippet)
  import Player from "../player/Player.svelte";
  import Playlist from "../playlist/Playlist.svelte";
  import ReactionBar from "../reactions/ReactionBar.svelte";
  import MainVideo from "../sharing/MainVideo.svelte";

  let { queue, share, pb, main, player, host, reactions, chat } = $props();
</script>

<main class="room">
  <div class="left">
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
    <MainVideo {main} {host} {share} />
    <Playlist
      items={queue.items}
      mainName={main.name}
      current={queue.item?.id}
      onadd={queue.addYouTube}
      onplay={queue.play}
      onremove={queue.remove}
    />
  </div>
  {@render chat()}
</main>

<style>
  .room {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 23rem;
    gap: 1rem;
    max-width: 90rem;
    margin: 0 auto;
    padding-bottom: 3rem;
  }
  .left {
    display: grid;
    gap: 1rem;
    align-content: start;
  }
  /* The chat is as tall as the screen next to it */
  .room > :global(.chat) {
    height: 0;
    min-height: 100%;
    max-height: 80vh;
  }
  @media (max-width: 980px) {
    .room {
      grid-template-columns: minmax(0, 1fr);
    }
    .room > :global(.chat) {
      height: 24rem;
      min-height: 0;
    }
  }
</style>
