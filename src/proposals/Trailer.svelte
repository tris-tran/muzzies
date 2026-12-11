<script>
  // A proposal's trailer: YouTube's picture of it, and on a click a modal that plays it (YouTube's
  // own player, just for us: nothing to do with the room's player). Closing it stops it.
  //   videoId   title: the movie's   onqueue(videoId): into the room's queue instead
  import Modal from "../ui/Modal.svelte";

  let { videoId, title, onqueue } = $props();
  let playing = $state(false);
</script>

<button type="button" class="thumb" aria-label="Play the trailer of {title}" onclick={() => (playing = true)}>
  <img src="https://i.ytimg.com/vi/{videoId}/mqdefault.jpg" alt="" loading="lazy" />
  <span class="play" aria-hidden="true">▶</span>
</button>

{#if playing}
  <Modal title="{title} · trailer" wide={true} onclose={() => (playing = false)}>
    <div class="video">
      <iframe
        src="https://www.youtube-nocookie.com/embed/{videoId}?autoplay=1&rel=0"
        title="{title} trailer"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowfullscreen
      ></iframe>
    </div>
    <footer>
      <a class="btn" href="https://www.youtube.com/watch?v={videoId}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>
      <button type="button" class="btn" onclick={() => (onqueue(videoId), (playing = false))}>＋ Add to the room's queue</button>
    </footer>
  </Modal>
{/if}

<style>
  .thumb {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    border-radius: 12px;
    overflow: hidden;
    background: #000;
    cursor: pointer;
  }
  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    transition: transform 0.25s;
  }
  .play {
    position: absolute;
    inset: 50% auto auto 50%;
    display: grid;
    place-items: center;
    width: 3.2rem;
    height: 3.2rem;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(6px);
    color: #fff;
    font-size: 1.2rem;
    transform: translate(-50%, -50%);
  }
  .thumb:hover img {
    transform: scale(1.04);
  }
  .thumb:hover .play {
    background: var(--accent);
    color: #1a1408;
  }
  .video {
    aspect-ratio: 16 / 9;
    border-radius: 12px;
    overflow: hidden;
    background: #000;
  }
  iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
  footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem;
  }
  footer a {
    text-decoration: none;
  }
</style>
