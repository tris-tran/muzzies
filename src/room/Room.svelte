<script>
  // A room: one shared Yjs document (doc.js), kept in step with everyone. This wires its parts:
  //   connection.svelte.js  the link, and who gets through it (knocks, members, the lockdown)
  //   people/roster         who's in, with checked profiles     chat/messages   the chat and knocks
  //   playlist/queue        the queue      sharing/share   the main video     player/playback   what's on
  import { onMount } from "svelte";
  import { settleHost } from "../admission/decide.js";
  import LockedNotice from "../admission/LockedNotice.svelte";
  import Waiting from "../admission/Waiting.svelte";
  import Chat from "../chat/Chat.svelte";
  import { chatMessages } from "../chat/messages.svelte.js";
  import { createClock } from "../network/clock.svelte.js";
  import People from "../people/People.svelte";
  import ProfileEditor from "../people/ProfileEditor.svelte";
  import { roster } from "../people/roster.svelte.js";
  import { playback } from "../player/playback.js";
  import { createQueue } from "../playlist/queue.svelte.js";
  import { createReactions } from "../reactions/reactions.svelte.js";
  import { mainShare } from "../sharing/share.svelte.js";
  import ChatOnly from "./ChatOnly.svelte";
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

{#snippet talk(shown)}
  <Chat {shown} messages={chat.list} onsend={chat.say} onaccept={chat.letIn} onreject={chat.turnAway} />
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
{#if editing}<div class="editor"><ProfileEditor {me} bind:profile /></div>{/if}

{#if !ready}
  <!-- opening the room's saved copy: a moment -->
{:else if !conn.member}
  <Waiting gaveUp={conn.gaveUp} others={conn.others} onretry={conn.start} {onleave} />
{:else}
  {#if conn.locked}<LockedNotice />{/if}
  <People people={people.list} />
  {#if chatOnly.on}
    <ChatOnly {queue} {pb} {shared} {reactions} chat={talk} said={chat.list.length} />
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
      said={chat.list.length}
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
</style>
