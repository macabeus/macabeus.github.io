<script lang="ts" generics="T extends { priority: number, link: string }">
  import type { Snippet } from 'svelte'
  import ExternalLink from '#lib/components/ExternalLink.svelte'

  let { works, children }: {
    works: { [name: string]: T },
    children: Snippet<[work: T, name: string]>,
  } = $props()

  const sortedWorks = $derived(
    Object
      .entries(works)
      .sort((a, b) => a[1].priority - b[1].priority)
  )
</script>

<style>
  div {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1rem;
  }

  article {
    border-top: 0.1px solid var(--border-color);
    padding-top: 0.3rem;
  }

  article h5 {
    margin: 0;
  }
</style>

<div>
  {#each sortedWorks as [name, workMetadata] (name)}
    <article>
      <h5><ExternalLink href={workMetadata.link}>{name}</ExternalLink></h5>

      {@render children(workMetadata, name)}
    </article>
  {/each}
</div>
