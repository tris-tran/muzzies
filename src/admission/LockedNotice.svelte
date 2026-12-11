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
    padding: 0.75rem 1.1rem;
    border-radius: 14px;
    background: rgba(192, 80, 77, 0.16);
    color: #f3b9b7;
    font-size: 0.88rem;
  }
</style>
