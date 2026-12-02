<script lang="ts" generics="T extends Post | Talk">
  import { SvelteSet } from 'svelte/reactivity'
  import EmptyState from '#lib/components/EmptyState.svelte'
  import ToggleButton from '#lib/components/ToggleButton.svelte'
  import WorkList from '#lib/components/WorkList.svelte'
  import type { Post, Talk } from '#lib/types.ts'

  let { works }: { works: T[] } = $props()

  const languages = $derived([...new Set(works.map(work => work.language))])
  const tags = $derived([...new Set(works.flatMap(work => work.tags))])

  const enabledLanguages = new SvelteSet<string>()
  const enabledTags = new SvelteSet<string>()

  // An empty filter group matches everything
  const filteredWorks = $derived(
    works.filter(work =>
      (enabledLanguages.size === 0 || enabledLanguages.has(work.language)) &&
      (enabledTags.size === 0 || work.tags.some(tag => enabledTags.has(tag)))
    )
  )

  const setMembership = (set: SvelteSet<string>, value: string, isMember: boolean) => {
    if (isMember) {
      set.add(value)
    } else {
      set.delete(value)
    }
  }
</script>

<style>
  .filters {
    margin-bottom: 1rem;
  }

  .filters > :global(:not(:last-child)) {
    margin-right: 0.35rem;
  }
</style>

<div class="filters">
  {#each languages as language (language)}
    <ToggleButton
      bind:pressed={
        () => enabledLanguages.has(language),
        (pressed) => setMembership(enabledLanguages, language, pressed)
      }
    >
      {language}
    </ToggleButton>
  {/each}
</div>

<div class="filters">
  {#each tags as tag (tag)}
    <ToggleButton
      bind:pressed={
        () => enabledTags.has(tag),
        (pressed) => setMembership(enabledTags, tag, pressed)
      }
    >
      {tag}
    </ToggleButton>
  {/each}
</div>

{#if filteredWorks.length > 0}
  <WorkList works={filteredWorks} />
{:else}
  <EmptyState />
{/if}
