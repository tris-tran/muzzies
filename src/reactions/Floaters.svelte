<script>
  // The reactions floating up over the player (see reactions.svelte.js). Never in the way of clicks.
  //   floating: [{ id, emoji, x }]
  import { paint } from "../paint.js";

  let { floating } = $props();
</script>

{#each floating as f (f.id)}
  <span class="floater" {@attach paint({ left: `${f.x}%` })} aria-hidden="true">{f.emoji}</span>
{/each}

<style>
  .floater {
    position: absolute;
    bottom: 12%;
    z-index: 3;
    font-size: clamp(1.8rem, 6cqw, 3.2rem);
    pointer-events: none;
    animation: float-up 3.2s ease-out forwards;
  }
  @keyframes float-up {
    0% {
      transform: translateY(0) scale(0.6);
      opacity: 0;
    }
    12% {
      transform: translateY(-8cqh) scale(1.1);
      opacity: 1;
    }
    100% {
      transform: translateY(-70cqh) scale(1);
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .floater {
      animation-duration: 0.01s;
    }
  }
</style>
