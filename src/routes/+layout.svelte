<script lang="ts">
  import type { Snippet } from 'svelte'
  import Header from '#lib/components/Header.svelte'
  import Seo from '#lib/components/Seo.svelte'
  import '../app.css';

  let { children }: { children: Snippet } = $props()
</script>

<style>
  /*
    Keeps the spacing the site had when the layout wrapped its content in a nested <body>,
    which received the browser's default body margin plus the body padding from app.css.
  */
  .page {
    margin: 8px;
  }

  @media screen and (min-width: 640px) {
    .page {
      padding: 0.5rem;
    }
  }

  @media screen and (min-width: 768px) {
    .page {
      margin: 0;
    }
  }

  main {
    margin-top: 4rem;
    margin-bottom: 4rem;
  }
</style>

<svelte:head>
  <title>Macabeus' Hub</title>
  <Seo />
</svelte:head>

<div class="page">
  <Header />

  <main>
    {@render children()}
  </main>
</div>
