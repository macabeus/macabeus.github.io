<script lang="ts">
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import WorkCell from '#lib/components/WorkCell.svelte'
  import type { EssaySection } from '#lib/sections.ts'
  import type { Essay } from '#lib/types.ts'
  import { featuredFirst } from '#lib/works.ts'

  let { essay, section }: { essay: Essay, section: EssaySection } = $props()
</script>

{#snippet translationLinks(translations: { language: string, link: string, note?: string }[])}
  {#if translations.length > 0}
    <p class="notes">
      Also in:
      <span class="comma-separated">
        {#each translations as translation (translation.link)}
          <span><ExternalLink href={translation.link}>{translation.language}</ExternalLink>{translation.note ?? ''}</span>
        {/each}
      </span>
    </p>
  {/if}
{/snippet}

{#if essay.kind === 'post'}
  {@const [featured, ...translations] = featuredFirst(essay.editions)}

  <WorkCell
    title={featured.title}
    link={featured.link}
    date={featured.date}
    topics={essay.topics}
    tech={essay.tech}
    {section}
    subject={essay.subject}
    self={essay}
  >
    {@render translationLinks(translations)}
  </WorkCell>
{:else}
  {@const [featured, ...translations] = featuredFirst(essay.editions)}
  {@const total = featured.chapters.length}

  <WorkCell
    title={featured.title}
    link={featured.chapters[0].link}
    topics={essay.topics}
    tech={essay.tech}
    {section}
    subject={essay.subject}
    self={essay}
  >
    <ol class="notes">
      {#each featured.chapters as chapter (chapter.link)}
        <li>
          <ExternalLink href={chapter.link}>{chapter.title}</ExternalLink>
          — <time datetime={chapter.date}>{chapter.date}</time>
        </li>
      {/each}
    </ol>
    <!-- A translation links to its first chapter, and says so when it doesn't have them all yet -->
    {@render translationLinks(translations.map(translation => ({
      language: translation.language,
      link: translation.chapters[0].link,
      note: translation.chapters.length < total ? ` (${translation.chapters.length} of ${total} chapters)` : undefined,
    })))}
  </WorkCell>
{/if}
