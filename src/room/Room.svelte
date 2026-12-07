<script>
  // A room: one shared Yjs document (see doc.js) kept in step with everyone connected. This
  // component opens the document and wires the room's parts together:
  //   connection.svelte.js  the link, and who gets through it (knocks, members, the lockdown)
  //   people/roster         who's in, with checked profiles     chat/messages   the chat and knocks
  //   playlist/queue        the queue      sharing/share   the main video     player/playback   what's on
  import { onMount } from "svelte";
  import { letIn, turnAway, settleHost } from "../admission/decide.js";
  import LockedNotice from "../admission/LockedNotice.svelte";
  import Waiting from "../admission/Waiting.svelte";
  import Chat from "../chat/Chat.svelte";
  import { chatMessages } from "../chat/messages.svelte.js";
  import { createClock } from "../network/clock.svelte.js";
  import People from "../people/People.svelte";
  import ProfileEditor from "../people/ProfileEditor.svelte";
  import { roster } from "../people/roster.svelte.js";
  import NowPlaying from "../player/NowPlaying.svelte";
  import { playback } from "../player/playback.js";
  import { createQueue } from "../playlist/queue.svelte.js";
  import ReactionBar from "../reactions/ReactionBar.svelte";
  import { createReactions } from "../reactions/reactions.svelte.js";
  import { mainShare } from "../sharing/share.svelte.js";
  import { connection } from "./connection.svelte.js";
  import { openRoom } from "./doc.js";
  import { storedFlag } from "./flag.svelte.js";
  import { liveRoom } from "./live.svelte.js";
  import RoomFull from "./RoomFull.svelte";
  import RoomHeader from "./RoomHeader.svelte";

  let { code, me, profile = $bindable(), create, onleave } = $props();
  // svelte-ignore state_referenced_locally (a room is made afresh for each code, and me doesn't change)
  const room = openRoom(code);
  const shared = liveRoom(room);
  const clock = createClock(); // everyone's clock vs ours: the player's state is the same moment everywhere
  // svelte-ignore state_referenced_locally
  const pb = playback(room, me, clock);
  let ready = $state(false); // the room's saved copy is open
  let editing = $state(false);
  const chatOnly = storedFlag("muzzies-chat-only"); // just the chat: e.g. a phone next to the big screen

  // svelte-ignore state_referenced_locally
  const ctx = { code, room, state: shared, me };
  const people = roster({ ...ctx, profile: () => profile, ready: () => ready, online: () => conn.online, pings: () => clock.pings });
  const queue = createQueue({ ...ctx, pb, person: people.person });
  const conn = connection({
    ...ctx,
    clock,
    hello: () => people.signed,
    onMessage: (peer, user, m, bytes) => reactions.receive(m) || share.receive(peer, user, m, bytes),
    onGone: (peer) => share.peerGone(peer),
  });
  const share = mainShare({ ...ctx, conn, queue, person: people.person });
  const reactions = createReactions({ post: (m) => conn.link?.post(m) });
  const chat = chatMessages({ ...ctx, person: people.person, knocks: () => conn.knocks });

  let stopped = false;
  onMount(() => {
    const stopSharing = share.start();
    room.ready.then(() => {
      if (stopped) return;
      settleHost(room, me, create);
      ready = true;
      conn.start();
    });
    return () => {
      stopped = true;
      stopSharing();
      conn.stop();
      shared.stop();
      room.close();
    };
  });
</script>

{#snippet talk()}
  <Chat messages={chat.list} onsend={chat.say} onaccept={(user) => letIn(room, me, user)} onreject={(user) => turnAway(room, me, user)} />
{/snippet}

<RoomHeader
  {code}
  {profile}
  member={conn.member}
  chatOnly={chatOnly.on}
  ontogglechat={() => chatOnly.set(!chatOnly.on)}
  onedit={() => (editing = !editing)}
  {onleave}
/>
{#if editing}
  <div class="editor"><ProfileEditor {me} bind:profile /></div>
{/if}

{#if !ready}
  <!-- opening the room's saved copy: a moment -->
{:else if !conn.member}
  <Waiting gaveUp={conn.gaveUp} others={conn.others} onretry={conn.start} {onleave} />
{:else}
  {#if conn.locked}<LockedNotice />{/if}
  <People people={people.list} />
  {#if chatOnly.on}
    <main class="chat-only">
      <NowPlaying title={queue.nowTitle} playing={!!shared.player.value.playing} target={pb.target} />
      <ReactionBar recent={reactions.recent} onsend={reactions.send} side="left" />
      {@render talk()}
    </main>
  {:else}
    <RoomFull
      {queue}
      {share}
      {pb}
      main={shared.main.value}
      player={shared.player.value}
      host={shared.meta.value.host === me.id}
      {reactions}
      chat={talk}
    />
  {/if}
{/if}

<style>
  .editor {
    max-width: 90rem;
    margin: 0 auto 1rem;
    padding: 1rem;
    border: 1px solid var(--line);
    border-radius: 14px;
  }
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
  .chat-only > :global(.chat) {
    min-height: 0;
  }
</style>
