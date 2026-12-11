<script>
  // In the lobby, while this browser is still in a room: a way back, and what leaving it means
  // (a browser keeps one room, see room/doc.js).
  let { current, named, onback } = $props();
</script>

<p class="current">
  You're in room <code>{current}</code>.
  <button type="button" class="btn" disabled={!named} onclick={onback}>Back to it</button>
  <span class="soft">Creating or joining another room leaves it: its chat and queue are deleted from this browser.</span>
</p>

<style>
  .current {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem 0.8rem;
    margin: 1.5rem 0 0;
    padding: 1rem 1.2rem;
    border-radius: var(--radius);
    background: var(--surface);
    font-size: 0.9rem;
  }
  .current .soft {
    flex-basis: 100%;
    font-size: 0.82rem;
  }
</style>
