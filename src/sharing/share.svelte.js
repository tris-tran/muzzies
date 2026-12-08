// The main video, from this browser's side. The host prepares one file (prepare.js), it's queued
// like a YouTube video, and viewers who choose to sync load it in pieces from the host
// (transfer.js), telling everyone how much they have ready (buffers.svelte.js).
//
//   const share = mainShare({ room, state, me, conn, queue, person })
//   share.prepared   share.preparing { title, progress, error }   share.local (we play our own copy)
//   share.gone (it's ours, but our copy isn't here)   share.source (a fetcher from the host, or null)
//   share.syncing / share.setSyncing(on)   share.buffers [{ id, name, …, ahead, waiting }]
//   share.addSubtitles(file) / share.removeSubtitles()   share.subtitlesError (couldn't read them)
//   share.file(file)   share.cancel()   share.clearError()   share.rename(name)   share.enqueue()
//   share.status(s): our player's buffer, every second   share.receive(peer, user, m, bytes)
//   share.peerGone(peer)   share.start() → stop()
import { storedFlag } from "../room/flag.svelte.js";
import { createBuffers } from "./buffers.svelte.js";
import { setMain, renameMain, mainEntry, setSubtitles, removeSubtitles } from "./main.js";
import { loadPrepared } from "./store.js";
import { readSubtitles } from "./subtitles.js";
import { serve, fetcher } from "./transfer.js";

const BUFFER_EVERY_MS = 2000;

export function mainShare({ room, state, me, conn, queue, person }) {
  let prepared = $state(null); // the prepared copy in this browser's storage (its description)
  let preparing = $state(null); // { title, progress, error, controller } while preparing one
  let subtitlesError = $state("");
  let myStatus = null; // our player's { ahead, waiting }
  // Viewers choose to sync (remembered in this browser; it keeps one room)
  const syncing = storedFlag("muzzies-syncing");
  const buffers = createBuffers();
  const fetchers = {}; // peer -> fetcher: one per connection to the host (not state: made on demand)
  const host = $derived(state.main.value.host);
  const playing = $derived(queue.item?.kind === "main");
  const local = $derived(!!state.main.value.id && host === me.id && prepared?.id === state.main.value.id);

  /** Loading from the host: their admitted connection's fetcher (the room's host only) */
  const source = $derived.by(() => {
    if (!playing || !host || host === me.id || host !== state.meta.value.host) return null;
    const peer = conn.peerOf(host);
    if (!peer || !conn.link) return null;
    fetchers[peer] ??= fetcher(conn.link, peer);
    return fetchers[peer];
  });
  const bufferList = $derived(Object.entries(buffers.fresh).map(([id, b]) => ({ id, ...person(id), ...b })));

  function file(f) {
    if (preparing && !preparing.error) return;
    prepared = null;
    const controller = new AbortController();
    preparing = { title: f.name, progress: 0, error: "", controller };
    // The converter is big: only loaded by a host who shares a file
    import("./prepare.js")
      .then(({ prepare }) => prepare(f, { onProgress: (p) => preparing && (preparing.progress = p), signal: controller.signal }))
      .then(
        (described) => {
          prepared = described;
          preparing = null;
          setMain(room, described, me);
          if (!room.playlist.toArray().some((e) => e.kind === "main")) queue.add(mainEntry(me));
        },
        (err) => preparing && (preparing = { ...preparing, error: err.message || String(err) }),
      );
  }

  function addSubtitles(f) {
    subtitlesError = "";
    readSubtitles(f).then(
      (subtitles) => setSubtitles(room, subtitles),
      (err) => (subtitlesError = err.message),
    );
  }

  /** How much we have ready: to everyone, every couple of seconds, while we sync and it's on */
  function sendBuffer() {
    if (!conn.link || !syncing.on || !playing || !source || !myStatus) return;
    conn.link.post({ type: "buffer", ...myStatus });
    buffers.report(me.id, myStatus);
  }

  return {
    get prepared() {
      return prepared;
    },
    get preparing() {
      return preparing;
    },
    get local() {
      return local;
    },
    get gone() {
      return playing && host === me.id && !local;
    },
    get source() {
      return source;
    },
    get syncing() {
      return syncing.on;
    },
    get buffers() {
      return bufferList;
    },
    get subtitlesError() {
      return subtitlesError;
    },
    get sharer() {
      return person(host).name;
    },
    setSyncing: (on) => syncing.set(on),
    file,
    addSubtitles,
    removeSubtitles: () => ((subtitlesError = ""), removeSubtitles(room)),
    cancel: () => preparing?.controller.abort(),
    clearError: () => (preparing = null),
    rename: (name) => renameMain(room, name),
    enqueue: () => queue.add(mainEntry(me)),
    status: (s) => (myStatus = s),
    receive(peer, user, m, bytes) {
      if (m?.type === "get" && host === me.id) serve(conn.link, peer, m, prepared);
      if (m?.type === "part") fetchers[peer]?.receive(m, bytes);
      if (m?.type === "buffer") buffers.report(user, m);
    },
    peerGone(peer) {
      fetchers[peer]?.stop();
      delete fetchers[peer];
    },
    start() {
      loadPrepared().then((m) => (prepared = m));
      const timer = setInterval(sendBuffer, BUFFER_EVERY_MS);
      return () => {
        clearInterval(timer);
        buffers.stop();
        preparing?.controller.abort();
      };
    },
  };
}
