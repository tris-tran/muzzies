<script>
  // A movie proposal's form, in a modal: proposing one, or editing one (anyone in the room can).
  // Its title, which theme it's in, its trailer (a YouTube link) and other links.
  //   heading: the modal's title   action: the button's ("Propose", "Save")
  //   initial: { title, theme, trailer (a link), links (text, one per line) }   themes: see proposals.svelte.js
  //   onsave({ title, theme, trailer, links })   onclose()
  import { youtubeId } from "../player/youtube.js";
  import Modal from "../ui/Modal.svelte";

  let { heading, action, initial, themes, onsave, onclose } = $props();
  // A copy to edit: nothing changes until it's saved
  // svelte-ignore state_referenced_locally
  const draft = $state({ ...initial });
  const badTrailer = $derived(!!draft.trailer.trim() && !youtubeId(draft.trailer));

  function save(event) {
    event.preventDefault();
    if (!draft.title.trim() || badTrailer) return;
    onsave(draft);
    onclose();
  }
</script>

<Modal title={heading} wide={false} {onclose}>
  <form onsubmit={save}>
    <label>
      <span>Title</span>
      <!-- svelte-ignore a11y_autofocus (a modal: the dialog puts focus on its first field to edit) -->
      <input bind:value={draft.title} maxlength="120" placeholder="e.g. The Thing (1982)" autofocus />
    </label>
    <label>
      <span>Theme</span>
      <select bind:value={draft.theme}>
        {#each themes as t (t.id)}<option value={t.id}>{t.name}</option>{/each}
      </select>
    </label>
    <label>
      <span>Trailer (a YouTube link)</span>
      <input bind:value={draft.trailer} placeholder="https://www.youtube.com/watch?v=…" aria-invalid={badTrailer} />
      {#if badTrailer}<small class="bad">That isn't a YouTube link</small>{/if}
    </label>
    <label>
      <span>Other links (IMDb, Letterboxd…), one per line</span>
      <textarea bind:value={draft.links} rows="4" placeholder="https://…"></textarea>
    </label>
    <footer>
      <button type="button" class="btn" onclick={onclose}>Cancel</button>
      <button type="submit" class="btn primary" disabled={!draft.title.trim() || badTrailer}>{action}</button>
    </footer>
  </form>
</Modal>

<style>
  form {
    display: grid;
    gap: 0.9rem;
  }
  label {
    display: grid;
    gap: 0.35rem;
  }
  label span {
    color: var(--soft);
    font-size: 0.82rem;
  }
  footer {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
  .bad {
    color: #f08a8a;
    font-size: 0.8rem;
  }
</style>
