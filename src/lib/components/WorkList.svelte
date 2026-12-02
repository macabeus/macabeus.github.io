<script lang="ts">
  import type { Snippet } from 'svelte'

  let { children }: { children: Snippet } = $props()
</script>

<style>
  div {
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
  }
</style>

<div>
  {@render children()}
</div>
