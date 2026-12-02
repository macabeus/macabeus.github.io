<script lang="ts">
  import EssayCell from '#lib/components/EssayCell.svelte'
  import FilterableWorks from '#lib/components/FilterableWorks.svelte'
  import PaperCell from '#lib/components/PaperCell.svelte'
  import WorkList from '#lib/components/WorkList.svelte'
  import { posts, threads } from '#lib/contents/essays.ts'
  import papers from '#lib/contents/papers.ts'
  import type { EssaySection } from '#lib/sections.ts'
  import type { Essay } from '#lib/types.ts'
  import { essayLanguages, essayTitle } from '#lib/works.ts'
</script>

{#snippet essayList(essays: Essay[], section: EssaySection)}
  <FilterableWorks works={essays} {section} languagesOf={essayLanguages}>
    {#snippet children(filteredEssays)}
      <WorkList>
        {#each filteredEssays as essay (essayTitle(essay))}
          <EssayCell {essay} {section} />
        {/each}
      </WorkList>
    {/snippet}
  </FilterableWorks>
{/snippet}

<article id="posts">
  <h1>Posts</h1>

  {@render essayList(posts, 'posts')}
</article>

<article id="threads">
  <h1>Threads</h1>

  {@render essayList(threads, 'threads')}
</article>

<article>
  <h1>Papers</h1>

  <WorkList>
    {#each papers as paper (paper.title)}
      <PaperCell {paper} />
    {/each}
  </WorkList>
</article>
