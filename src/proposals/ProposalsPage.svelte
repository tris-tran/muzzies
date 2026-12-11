<script>
  // The room's movie proposals: pick a theme (or make one), see what's proposed in it, best liked
  // first. Proposing one and editing one (anyone can) use the same form, in a modal (ProposalForm).
  //   proposals: proposals.svelte.js   onqueue(videoId): a proposal's YouTube link, into the queue
  import ProposalCard from "./ProposalCard.svelte";
  import ProposalForm from "./ProposalForm.svelte";
  import ThemeBar from "./ThemeBar.svelte";

  let { proposals, onqueue } = $props();
  let picked = $state(null);
  const theme = $derived(proposals.themes.find((t) => t.id === picked) ?? proposals.themes[0]);
  const list = $derived(theme && proposals.inTheme(theme.id));
  let form = $state(null); // the form's open: "new", or the id of the proposal being edited
  const edited = $derived(list?.find((p) => p.id === form));
  // The form, as it opens: to propose a movie in this theme, or to edit one
  const open = $derived.by(() => {
    if (form === "new" && theme) {
      const initial = { title: "", theme: theme.id, trailer: "", links: "" };
      return {
        heading: `Propose a movie for ${theme.name}`,
        action: "Propose",
        initial,
        onsave: proposals.propose,
      };
    }
    if (!edited) return null;
    const trailer = (edited.trailer && `https://www.youtube.com/watch?v=${edited.trailer}`) || "";
    const initial = { title: edited.title, theme: edited.theme, trailer, links: edited.links.join("\n") };
    return { heading: "Edit proposal", action: "Save", initial, onsave: (d) => proposals.edit(edited.id, d) };
  });

  function removeTheme() {
    const sure = !theme.count || confirm(`Remove “${theme.name}” and its ${theme.count} proposals?`);
    if (sure) proposals.removeTheme(theme.id);
  }
</script>

<section class="proposals" aria-label="Movie proposals">
  <ThemeBar
    themes={proposals.themes}
    current={theme?.id}
    onpick={(id) => (picked = id)}
    onadd={(name) => (picked = proposals.addTheme(name))}
  />
  {#if theme}
    <header>
      <h2>{theme.name}</h2>
      <span class="soft">by {theme.by.name}</span>
      <span class="gap"></span>
      {#if theme.removable}<button type="button" class="btn" onclick={removeTheme}>Remove theme</button>{/if}
      <button type="button" class="btn primary" onclick={() => (form = "new")}>＋ Propose a movie</button>
    </header>
    <div class="list">
      {#each list as p (p.id)}
        <ProposalCard
          {p}
          onvote={(vote) => proposals.vote(p.id, vote)}
          onedit={() => (form = p.id)}
          onremove={() => proposals.removeProposal(p.id)}
          oncomment={(text) => proposals.comment(p.id, text)}
          onremovecomment={proposals.removeComment}
          {onqueue}
        />
      {:else}
        <p class="soft empty">No movies proposed for {theme.name} yet.</p>
      {/each}
    </div>
  {:else}
    <p class="soft empty">No themes yet. Make one (“Horror night”, “90s comedies”…) and propose movies for it.</p>
  {/if}
</section>
{#if open}<ProposalForm {...open} themes={proposals.themes} onclose={() => (form = null)} />{/if}

<style>
  .proposals {
    display: grid;
    gap: 1rem;
    align-content: start;
  }
  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem 0.8rem;
  }
  h2 {
    margin: 0;
    font-size: 1.4rem;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .gap {
    flex: 1;
  }
  .list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
    gap: 0.8rem;
    align-items: start;
  }
  .empty {
    margin: 0;
    padding: 1.5rem 0;
    text-align: center;
  }
</style>
