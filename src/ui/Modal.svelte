<script>
  // A modal window: the browser's own <dialog>, so focus stays inside it, Escape closes it and the
  // page behind can't be used. Clicking outside it closes it too. Shown while it's in the page:
  //   {#if editing}<Modal title="…" onclose={() => (editing = null)}>…</Modal>{/if}
  //   title   wide: room for a video   onclose()   children: what's in it
  let { title, wide, onclose, children } = $props();

  const open = (dialog) => {
    dialog.showModal();
    return () => dialog.close();
  };
  /** A click on the dialog itself (not on what's in it) is on the backdrop around it */
  const outside = (event) => event.target === event.currentTarget && onclose();
</script>

<dialog class:wide {@attach open} aria-label={title} {onclose} onclick={outside}>
  <div class="box">
    <header>
      <h2>{title}</h2>
      <button type="button" class="close" aria-label="Close" onclick={onclose}>✕</button>
    </header>
    {@render children()}
  </div>
</dialog>

<style>
  dialog {
    width: min(34rem, calc(100vw - 2rem));
    padding: 0;
    color: var(--ink);
    background: var(--surface);
    border: 0;
    border-radius: 22px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  }
  dialog::backdrop {
    background: rgba(5, 6, 9, 0.6);
    backdrop-filter: blur(4px);
  }
  .box {
    display: grid;
    gap: 1.1rem;
    padding: 1.4rem;
  }
  header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  h2 {
    flex: 1;
    margin: 0;
    font-size: 1.1rem;
    font-weight: 600;
  }
  .close {
    padding: 0.25rem 0.5rem;
    color: var(--soft);
    background: none;
    border: 0;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
  }
  .close:hover {
    color: var(--ink);
    background: var(--raised);
  }
  dialog.wide {
    width: min(64rem, calc(100vw - 2rem), calc((100dvh - 11rem) * 16 / 9)); /* a 16:9 video fits the window */
  }
</style>
