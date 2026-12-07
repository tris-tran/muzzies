<script>
  // A round badge: the person's emoji on their color
  import { paint } from "../paint.js";

  let { emoji, color, size } = $props();
</script>

<span class="avatar" {@attach paint({ "--size": size, background: color || "#555" })} aria-hidden="true">{emoji || "🙂"}</span>

<style>
  .avatar {
    display: inline-grid;
    place-items: center;
    flex: none;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    font-size: calc(var(--size) * 0.55);
    line-height: 1;
  }
</style>
