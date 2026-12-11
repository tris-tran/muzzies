<script>
  // The themes, one chip each (how many movies in it), and a box to make a new one.
  //   themes: see proposals.svelte.js   current: the open theme's id   onpick(id)   onadd(name)
  let { themes, current, onpick, onadd } = $props();
  let name = $state("");

  function add(event) {
    event.preventDefault();
    if (!name.trim()) return;
    onadd(name);
    name = "";
  }
</script>

<nav class="themes" aria-label="Themes">
  {#each themes as t (t.id)}
    <button type="button" class="chip" class:on={t.id === current} aria-pressed={t.id === current} onclick={() => onpick(t.id)}>
      {t.name}<span class="count">{t.count}</span>
    </button>
  {/each}
  <form onsubmit={add}>
    <input bind:value={name} placeholder="New theme, e.g. Horror night" maxlength="60" aria-label="New theme" />
    <button type="submit" class="btn" disabled={!name.trim()}>Add theme</button>
  </form>
</nav>

<style>
  .themes {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }
  .chip {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.45rem 0.6rem 0.45rem 0.95rem;
    color: var(--ink);
    background: var(--surface);
    border: 0;
    border-radius: 12px;
    font: inherit;
    font-size: 0.92rem;
    cursor: pointer;
    transition: background 0.15s;
  }
  .chip.on {
    color: var(--accent);
    background: var(--accent-soft);
  }
  .count {
    min-width: 1.3rem;
    padding: 0 0.35rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.1);
    font-size: 0.72rem;
    font-weight: 600;
    line-height: 1.3rem;
    text-align: center;
  }
  form {
    display: flex;
    flex: 1;
    gap: 0.4rem;
    min-width: 16rem;
  }
  form input {
    flex: 1;
    min-width: 0;
  }
  .chip:hover {
    background: var(--raised);
  }
</style>
