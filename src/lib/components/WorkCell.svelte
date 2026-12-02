<script lang="ts">
  import type { Snippet } from 'svelte'
  import { filterableTopics } from '#lib/catalog.ts'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import MediaIcon from '#lib/components/MediaIcon.svelte'
  import RelatedLink from '#lib/components/RelatedLink.svelte'
  import { type FilterSection, topicHref } from '#lib/sections.ts'
  import type { SubjectId, Tech, Topic } from '#lib/types.ts'

  // The layout shared by every talk, post, podcast, paper and project: a linked title, notes, then the date and tags
  let { title, link, watchLink, date, topics = [], tech = [], section, subject, self, children }: {
    title: string,
    link?: string,
    /** Watching is the most common reason to open a talk, so its recording gets its own link */
    watchLink?: string,
    /** Left out when the work lists its own dated events, episodes or chapters */
    date?: string,
    topics?: Topic[],
    tech?: Tech[],
    /** The filtered list a topic leads to. Topics are plain labels on pages without filters */
    section?: FilterSection,
    subject?: SubjectId,
    /** The work shown, so the subject's other works can be counted without it */
    self?: object,
    children?: Snippet,
  } = $props()
</script>

<style>
  h5 {
    margin: 0;
  }

  .watch {
    font-size: 60%;
    white-space: nowrap;
  }

  article :global(p),
  article :global(ol),
  article :global(ul) {
    margin: 0.5rem 0 0 0;
  }

  article :global(ol) {
    padding-left: 1.5rem;
  }

  /* The date and tags, kept small so they read as details of the work above them */
  .meta {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.35rem;
    margin-top: 0.6rem;
    font-size: 0.85rem;
  }

  time {
    margin-right: 0.25rem;
    opacity: 0.75;
    font-variant-numeric: tabular-nums;
  }

  a.chip:hover {
    border-color: var(--link-color);
    text-decoration: none;
  }

  /* A topic that isn't a filter has nothing to open, so it doesn't look like a link */
  span.chip:not(.filled) {
    color: var(--text-color);
  }
</style>

<article>
  <h5>
    <ExternalLink href={link}>{title}</ExternalLink>
    {#if watchLink}
      &ensp;<span class="watch"><ExternalLink href={watchLink}><MediaIcon kind="video" />Watch</ExternalLink></span>
    {/if}
  </h5>

  {@render children?.()}

  {#if date || topics.length > 0 || tech.length > 0}
    <div class="meta">
      {#if date}
        <time datetime={date}>{date}</time>
      {/if}
      {#each topics as topic (topic)}
        {#if section && filterableTopics.has(topic)}
          <a class="chip" href={topicHref(section, topic)} title="All {section} on {topic}">{topic}</a>
        {:else}
          <span class="chip">{topic}</span>
        {/if}
      {/each}
      {#each tech as name (name)}
        <span class="chip filled">{name}</span>
      {/each}
    </div>
  {/if}

  {#if subject}
    <RelatedLink {subject} {self} />
  {/if}
</article>
