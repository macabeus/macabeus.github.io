<script lang="ts" generics="T extends { topics: Topic[] }">
  import type { Snippet } from 'svelte'
  import { SvelteSet } from 'svelte/reactivity'
  import { afterNavigate, goto } from '$app/navigation'
  import { page } from '$app/state'
  import { filterableTopics } from '#lib/catalog.ts'
  import EmptyState from '#lib/components/EmptyState.svelte'
  import ToggleButton from '#lib/components/ToggleButton.svelte'
  import { type FilterName, type FilterSection, filterParam, sectionHref } from '#lib/sections.ts'
  import type { Topic } from '#lib/types.ts'

  let { works, section, languagesOf, onlyFilters = [], children }: {
    works: T[],
    section: FilterSection,
    /** A work can be available in more than one language, e.g. a translated post */
    languagesOf: (work: T) => string[],
    /** Narrow the list to works with something, e.g. a recording */
    onlyFilters?: { id: string, label: string, test: (work: T) => boolean }[],
    /** Renders the works that match the enabled filters */
    children: Snippet<[T[]]>,
  } = $props()

  type Option = { value: string, label: string, count: number }
  type Group = {
    name: FilterName,
    label: string,
    options: Option[],
    enabled: SvelteSet<string>,
    matches: (work: T, value: string) => boolean,
  }

  const byCount = (options: Option[]) => options.toSorted((a, b) => b.count - a.count)
  const optionsFrom = (values: string[], matches: (work: T, value: string) => boolean): Option[] =>
    byCount([...new Set(values)].map(value => ({
      value,
      label: value,
      count: works.filter(work => matches(work, value)).length,
    })))

  const languageMatches = (work: T, language: string) => languagesOf(work).includes(language)
  const topicMatches = (work: T, topic: string) => work.topics.includes(topic as Topic)
  const onlyMatches = (work: T, id: string) => onlyFilters.find(filter => filter.id === id)?.test(work) ?? true

  const enabled = { language: new SvelteSet<string>(), topic: new SvelteSet<string>(), only: new SvelteSet<string>() }

  const groups: Group[] = $derived([
    {
      name: 'language',
      label: 'Language',
      options: optionsFrom(works.flatMap(languagesOf), languageMatches),
      enabled: enabled.language,
      matches: languageMatches,
    },
    {
      name: 'topic',
      label: 'Topic',
      options: optionsFrom(works.flatMap(work => work.topics).filter(topic => filterableTopics.has(topic)), topicMatches),
      enabled: enabled.topic,
      matches: topicMatches,
    },
    ...(onlyFilters.length > 0 ? [{
      name: 'only' as const,
      label: 'Show only',
      options: onlyFilters.map(({ id, label, test }) => ({ value: id, label, count: works.filter(test).length })),
      enabled: enabled.only,
      matches: onlyMatches,
    }] : []),
  ])

  // Within a group any enabled option matches; across groups every group must match. An empty group matches everything
  const filteredWorks = $derived(
    works.filter(work =>
      groups.every(group => group.enabled.size === 0 || [...group.enabled].some(value => group.matches(work, value)))
    )
  )

  const anyEnabled = $derived(groups.some(group => group.enabled.size > 0))

  // The URL holds the filters so a filtered list can be shared, and so a topic under a work can link to its list.
  // It's only read in the browser: pages are prerendered without query strings
  const readFromUrl = (url: URL) => {
    for (const group of groups) {
      const known = new Set(group.options.map(option => option.value))
      group.enabled.clear()
      for (const value of url.searchParams.getAll(filterParam(section, group.name))) {
        if (known.has(value)) {
          group.enabled.add(value)
        }
      }
    }
  }

  // Starts from the address bar, not page.url: shallow updates don't change page.url, and another list's filters
  // on the same page must be kept
  const writeToUrl = () => {
    const { searchParams } = new URL(location.href)
    for (const group of groups) {
      const param = filterParam(section, group.name)
      searchParams.delete(param)
      group.enabled.forEach(value => searchParams.append(param, value))
    }
    goto(sectionHref(section, searchParams), { state: page.state, shallow: true, replace: true })
  }

  afterNavigate(({ to }) => {
    if (to) {
      readFromUrl(to.url)
    }
  })

  const toggle = (group: Group, value: string, pressed: boolean) => {
    if (pressed) {
      group.enabled.add(value)
    } else {
      group.enabled.delete(value)
    }
    writeToUrl()
  }

  const clear = () => {
    groups.forEach(group => group.enabled.clear())
    writeToUrl()
  }
</script>

<style>
  .filters {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 0.5rem 0.75rem;
    align-items: center;
    margin-bottom: 1.5rem;
  }

  .label {
    font-size: 0.85rem;
    opacity: 0.7;
  }

  .options {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
    align-items: center;
  }

  .count {
    margin-left: 0.3rem;
    opacity: 0.6;
    font-variant-numeric: tabular-nums;
  }

  .clear {
    border: none;
    background: none;
    padding: 0;
    font-size: 0.85rem;
    color: var(--link-color);
    text-decoration: underline;
    cursor: pointer;
  }
</style>

<div class="filters">
  {#each groups as group (group.name)}
    <span class="label">{group.label}</span>
    <div class="options">
      {#each group.options as option (option.value)}
        <ToggleButton
          bind:pressed={() => group.enabled.has(option.value), (pressed) => toggle(group, option.value, pressed)}
        >
          {option.label}<span class="count">{option.count}</span>
        </ToggleButton>
      {/each}
    </div>
  {/each}

  {#if anyEnabled}
    <span></span>
    <div><button class="clear" onclick={clear}>Clear filters</button></div>
  {/if}
</div>

{#if filteredWorks.length > 0}
  {@render children(filteredWorks)}
{:else}
  <EmptyState />
{/if}
