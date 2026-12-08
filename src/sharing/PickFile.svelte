<script>
  // A button that picks a file. accept: which (see <input type=file>); onfile(file); children: the button's text
  let { accept, title, disabled, onfile, children } = $props();

  function pick(event) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (file) onfile(file);
  }
</script>

<label class="btn" class:disabled {title}>
  {@render children()}
  <input type="file" {accept} onchange={pick} hidden />
</label>

<style>
  label {
    justify-self: start;
  }
  .disabled {
    opacity: 0.4;
    pointer-events: none;
  }
</style>
