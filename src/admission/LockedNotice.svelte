<script>
  // Shown to members once the room stopped listening to knocks (see rules.js)
  import { REJECT_LIMIT } from "./rules.js";
</script>

<p class="locked">
  🔒 Locked: {REJECT_LIMIT} people have been turned away, so only members can get in now. Knocks from anyone else are ignored.
</p>

<style>
  .locked {
    max-width: 90rem;
    margin: 0 auto 1rem;
    padding: 0.6rem 1rem;
    border: 1px solid #c0504d;
    border-radius: 12px;
    font-size: 0.88rem;
  }
</style>
