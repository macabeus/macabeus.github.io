<script lang="ts">
  import { subjectContents } from '#lib/catalog.ts'
  import EpisodeCell from '#lib/components/EpisodeCell.svelte'
  import EssayCell from '#lib/components/EssayCell.svelte'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import PaperCell from '#lib/components/PaperCell.svelte'
  import PodcastCell from '#lib/components/PodcastCell.svelte'
  import TalkCell from '#lib/components/TalkCell.svelte'
  import WorkCell from '#lib/components/WorkCell.svelte'
  import WorkList from '#lib/components/WorkList.svelte'
  import subjects from '#lib/contents/subjects.ts'
  import { setCurrentSubject } from '#lib/currentSubject.ts'
  import { essayTitle, podcastTitle, talkTitle } from '#lib/works.ts'
  import type { PageProps } from './$types'

  let { data }: PageProps = $props()

  // The works on this page shouldn't link back to it
  setCurrentSubject(() => data.id)

  const subject = $derived(subjects[data.id])
  const contents = $derived(subjectContents(data.id))
</script>

<style>
  h2 {
    margin-top: 3rem;
  }
</style>

<svelte:head>
  <title>{subject.title} — Macabeus' Hub</title>
</svelte:head>

<article>
  <h1>{subject.title}</h1>

  <p>{subject.description}</p>

  {#if subject.links.length > 0}
    <p class="dot-separated">
      {#each subject.links as { label, url } (url)}
        <span><ExternalLink href={url}>{label}</ExternalLink></span>
      {/each}
    </p>
  {/if}

  {#if contents.talks.length > 0}
    <h2>Talks</h2>
    <WorkList>
      {#each contents.talks as talk (talkTitle(talk))}
        <TalkCell {talk} />
      {/each}
    </WorkList>
  {/if}

  {#if contents.posts.length > 0}
    <h2>Posts</h2>
    <WorkList>
      {#each contents.posts as essay (essayTitle(essay))}
        <EssayCell {essay} section="posts" />
      {/each}
    </WorkList>
  {/if}

  {#if contents.threads.length > 0}
    <h2>Threads</h2>
    <WorkList>
      {#each contents.threads as essay (essayTitle(essay))}
        <EssayCell {essay} section="threads" />
      {/each}
    </WorkList>
  {/if}

  {#if contents.podcasts.length > 0 || contents.episodes.length > 0}
    <h2>Podcast</h2>
    <WorkList>
      {#each contents.podcasts as podcast (podcastTitle(podcast))}
        <PodcastCell {podcast} />
      {/each}
      {#each contents.episodes as { show, episode } (episode.title)}
        <EpisodeCell {episode} {show} role="host" />
      {/each}
    </WorkList>
  {/if}

  {#if contents.papers.length > 0}
    <h2>Papers</h2>
    <WorkList>
      {#each contents.papers as paper (paper.title)}
        <PaperCell {paper} />
      {/each}
    </WorkList>
  {/if}

  {#if contents.projects.length > 0}
    <h2>Code</h2>
    <WorkList>
      {#each contents.projects as project (project.link)}
        <WorkCell title={project.name} link={project.link}>
          <p class="notes">{project.description}</p>
        </WorkCell>
      {/each}
    </WorkList>
  {/if}
</article>
