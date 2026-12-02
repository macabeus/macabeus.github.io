<script lang="ts">
  import type { Snippet } from 'svelte'
  import Header from '../components/Header.svelte'
  import Seo from '../components/Seo.svelte'
  import '../app.css';

  let { children }: { children: Snippet } = $props()
</script>

<style>
  main {
    margin-top: 4rem;
    margin-bottom: 4rem;
  }
</style>

<svelte:head>
  <title>Macabeus' Hub</title>
  <Seo />
</svelte:head>

<Header />

<main>
  {@render children()}
</main>
