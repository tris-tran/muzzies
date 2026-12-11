<script>
  // The room's main screen. Two pages (tabs): watching (the player, the main video's card under it)
  // and the movie proposals. Beside them, always: the chat and the queue (a tab each), as tall as the
  // player (what's in them scrolls). The player stays while the proposals are open: it keeps playing.
  //   queue: playlist/queue.svelte.js   share: sharing/share.svelte.js   pb: player/playback.js
  //   main: the doc's main video   player: the doc's player state   host: we're the room's host
  //   reactions: reactions/reactions.svelte.js   proposals: proposals/proposals.svelte.js
  //   chat(shown): the chat panel (a snippet)   said: its messages
  import Player from "../player/Player.svelte";
  import ProposalsPage from "../proposals/ProposalsPage.svelte";
  import ReactionBar from "../reactions/ReactionBar.svelte";
  import MainVideo from "../sharing/MainVideo.svelte";
  import PageTabs from "./PageTabs.svelte";
  import SidePanel from "./SidePanel.svelte";

  let { queue, share, pb, main, player, host, reactions, proposals, chat, said } = $props();
  let page = $state("watch");
  const proposed = $derived(proposals.themes.reduce((n, t) => n + t.count, 0));
</script>

<main class="room" class:browsing={page !== "watch"}>
  <PageTabs {page} onpick={(p) => (page = p)} {proposed} />
  <div class="stage" class:off={page !== "watch"}>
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
  <div class="card" class:off={page !== "watch"}><MainVideo {main} {host} {share} /></div>
  {#if page === "proposals"}<div class="page"><ProposalsPage {proposals} onqueue={queue.addYouTube} /></div>{/if}
</main>

<style>
  .room {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 23rem;
    grid-template-rows: auto 1fr; /* the chat's extra height goes under the tabs, not into them */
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
  .stage,
  .card,
  .page {
    grid-column: 1;
  }
  /* Beside the page tabs and the player, and exactly as tall: the player sets the height, not the side */
  .room > :global(.side) {
    grid-column: 2;
    grid-row: 1 / 3;
    align-self: stretch;
    height: 0;
    min-height: max(100%, 24rem);
  }
  /* On the proposals page: as tall as the window, and it stays there as the page scrolls */
  .browsing > :global(.side) {
    position: sticky;
    top: 1rem;
    align-self: start;
    height: min(calc(100dvh - 2rem), 52rem);
    min-height: 24rem;
  }
  .off {
    display: none;
  }
  @media (max-width: 980px) {
    .room {
      grid-template-columns: minmax(0, 1fr);
    }
    .room > :global(.side) {
      grid-column: 1;
      grid-row: auto;
      position: static;
      height: 28rem;
      min-height: 0;
    }
    .browsing > :global(.side) {
      order: 1; /* the proposals first, then the chat */
    }
  }
</style>
