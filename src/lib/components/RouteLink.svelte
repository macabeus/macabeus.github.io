<script lang="ts">
  import type { Snippet } from 'svelte'
  import { resolve } from '$app/paths'
  import { page } from '$app/state'
  import type { RouteId } from '$app/types'
  import { samePage } from '#lib/site.ts'

  // The navigation only links to pages without parameters
  type StaticRouteId = Exclude<RouteId, `${string}[${string}`>

  let { path, children }: { path: StaticRouteId, children: Snippet } = $props()

  const active = $derived(samePage(page.url.pathname, path))
</script>

<style>
  .active {
    font-weight: bold;
    color: var(--black);
  }
</style>

<a href={resolve(path)} class:active>
  {@render children()}
</a>
