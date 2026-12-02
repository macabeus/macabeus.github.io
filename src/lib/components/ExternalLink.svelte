<script lang="ts">
  import type { Snippet } from 'svelte'

  // Renders plain text when there is no link, so callers don't need to branch
  let { href, children }: { href?: string, children: Snippet } = $props()
</script>

{#if href}
  <a {href} target="_blank" rel="noopener noreferrer">{@render children()}</a>
{:else}
  {@render children()}
{/if}
