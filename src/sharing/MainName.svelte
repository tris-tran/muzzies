<script>
  // The main video's name: the host can change it (Enter or leaving the box saves), others see it.
  //   name   host: we're the room's host   onrename(name)
  let { name, host, onrename } = $props();
</script>

{#if host}
  <input
    class="name"
    value={name}
    maxlength="80"
    aria-label="The main video's name"
    onchange={(e) => onrename(e.currentTarget.value)}
    onkeydown={(e) => e.key === "Enter" && e.currentTarget.blur()}
  />
{:else}
  <strong class="name">{name}</strong>
{/if}

<style>
  .name {
    flex: 1;
    min-width: 10rem;
    font-weight: 500;
  }
  input {
    padding: 0.35rem 0.7rem;
    font: inherit;
    font-weight: 500;
    color: var(--ink);
    background: none;
    border: 1px solid transparent;
    border-radius: 999px;
  }
  input:hover,
  input:focus {
    border-color: var(--line);
    outline: none;
  }
</style>
