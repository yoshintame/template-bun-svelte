<script lang="ts">
  import { describeClicks } from '#lib/clicks.ts'

  let count = $state(0)
  const label = $derived(describeClicks(count))
</script>

<button type="button" onclick={() => (count += 1)}>{label}</button>

<style>
  button {
    padding: 0.5rem 1rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    cursor: pointer;
  }

  button:hover {
    border-color: var(--color-accent);
  }
</style>
