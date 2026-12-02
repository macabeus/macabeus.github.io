<script lang="ts">
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import MediaLinks from '#lib/components/MediaLinks.svelte'
  import WorkCell from '#lib/components/WorkCell.svelte'
  import type { Classification, PodcastEpisode } from '#lib/types.ts'

  // A single podcast episode as its own entry. Its recording is the Watch link, so only the audio is listed below
  let { episode, show, role, topics = [], tech, subject, self }: {
    episode: PodcastEpisode,
    show: { title: string, link?: string },
    role: 'host' | 'guest',
    self?: object,
  } & Partial<Classification> = $props()
</script>

<WorkCell
  title={episode.title}
  link={episode.videoLink ?? episode.audioLink}
  watchLink={episode.videoLink}
  date={episode.date}
  {topics}
  {tech}
  {subject}
  {self}
>
  <p class="notes dash-separated">
    <span>
      {role === 'guest' ? 'As guest on' : 'Episode of'}
      <ExternalLink href={show.link}>{show.title}</ExternalLink>{role === 'host' ? ', as host' : ''}
    </span>
    {#if episode.audioLink}
      <span><MediaLinks media={[{ kind: 'audio', url: episode.audioLink }]} /></span>
    {/if}
  </p>
</WorkCell>
