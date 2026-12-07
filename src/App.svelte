<script>
  // Lobby or room. The room code sits in the address (#code), so an invite link opens the room
  // straight away, once we know your name.
  import Lobby from "./lobby/Lobby.svelte";
  import Room from "./room/Room.svelte";
  import OneTab from "./room/OneTab.svelte";
  import { codeFromHash, newCode } from "./room/codes.js";
  import { currentRoom } from "./room/doc.js";
  import { myIdentity } from "./people/identity.js";
  import { loadProfile, saveProfile } from "./people/profile.js";

  let me = $state(null); // { id, key, sign }
  myIdentity().then((identity) => (me = identity));

  let profile = $state(loadProfile());
  $effect(() => saveProfile($state.snapshot(profile)));
  const named = () => !!profile.name.trim();

  let code = $state(codeFromHash());
  // svelte-ignore state_referenced_locally
  let inRoom = $state(!!code && named());
  let creating = $state(false); // this browser just made the room: it becomes the host

  function enter(c, create) {
    code = c;
    creating = create;
    inRoom = true;
    if (location.hash.slice(1) !== c) history.pushState(null, "", `#${c}`);
  }
  function leave() {
    history.pushState(null, "", location.pathname);
    code = "";
    inRoom = false;
    creating = false;
  }
  function onhashchange() {
    code = codeFromHash();
    creating = false;
    inRoom = !!code && named();
  }
</script>

<svelte:window {onhashchange} onpopstate={onhashchange} />

{#if !me}
  <p class="soft loading">Getting ready…</p>
{:else if inRoom}
  {#key code}
    <OneTab onleave={leave}>
      <Room {code} {me} bind:profile create={creating} onleave={leave} />
    </OneTab>
  {/key}
{:else}
  <Lobby {me} bind:profile {code} current={currentRoom()} oncreate={() => enter(newCode(), true)} onjoin={(c) => enter(c, false)} />
{/if}

<style>
  .loading {
    text-align: center;
    margin-top: 30vh;
  }
</style>
