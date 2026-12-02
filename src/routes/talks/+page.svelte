<script lang="ts">
  import FilterableWorks from '#lib/components/FilterableWorks.svelte'
  import TalkCell from '#lib/components/TalkCell.svelte'
  import WorkList from '#lib/components/WorkList.svelte'
  import talks from '#lib/contents/talks.ts'
  import { hasRecording, talkLanguages, talkTitle } from '#lib/works.ts'
</script>

<article>
  <h1>Talks</h1>

  <FilterableWorks
    works={talks}
    section="talks"
    languagesOf={talkLanguages}
    onlyFilters={[{ id: 'video', label: 'With video', test: hasRecording }]}
  >
    {#snippet children(filteredTalks)}
      <WorkList>
        {#each filteredTalks as talk (talkTitle(talk))}
          <TalkCell {talk} />
        {/each}
      </WorkList>
    {/snippet}
  </FilterableWorks>
</article>
