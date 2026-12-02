<script lang="ts">
  import DatedList from '#lib/components/DatedList.svelte'
  import EpisodeCell from '#lib/components/EpisodeCell.svelte'
  import MediaLinks from '#lib/components/MediaLinks.svelte'
  import RelatedLink from '#lib/components/RelatedLink.svelte'
  import WorkCell from '#lib/components/WorkCell.svelte'
  import type { Media, Podcast, PodcastEpisode } from '#lib/types.ts'

  let { podcast }: { podcast: Podcast } = $props()

  const mediaOf = (episode: PodcastEpisode): Media[] => [
    ...(episode.videoLink ? [{ kind: 'video' as const, url: episode.videoLink }] : []),
    ...(episode.audioLink ? [{ kind: 'audio' as const, url: episode.audioLink }] : []),
  ]
</script>

{#if podcast.kind === 'host'}
  <WorkCell
    title={podcast.title}
    link={podcast.link}
    topics={podcast.topics}
    tech={podcast.tech}
    subject={podcast.subject}
    self={podcast}
  >
    <p class="notes">As host. Episodes:</p>

    <DatedList items={podcast.episodes} date={episode => episode.date}>
      {#snippet children(episode)}
        {@const media = mediaOf(episode)}
        <span class="dash-separated">
          <span>{episode.title}</span>
          {#if media.length > 0}
            <span><MediaLinks {media} /></span>
          {/if}
        </span>
        {#if episode.subject && episode.subject !== podcast.subject}
          <RelatedLink subject={episode.subject} self={episode} prefix="On" />
        {/if}
      {/snippet}
    </DatedList>
  </WorkCell>
{:else}
  <EpisodeCell
    episode={podcast.episode}
    show={{ title: podcast.show }}
    role="guest"
    topics={podcast.topics}
    tech={podcast.tech}
    subject={podcast.subject}
    self={podcast}
  />
{/if}
