<script lang="ts">
  import Counter from '#lib/counter.svelte'
</script>

<svelte:head>
  <title>Hello world</title>
</svelte:head>

<main>
  <h1>Hello world</h1>
  <p>A static SvelteKit site on Bun.</p>
  <Counter />
</main>

<style>
  main {
    max-width: 40rem;
    margin: 0 auto;
    padding: 4rem 1.5rem;
  }

  p {
    color: var(--color-text-muted);
  }
</style>
