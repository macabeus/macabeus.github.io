<script lang="ts">
  import DatedList from '#lib/components/DatedList.svelte'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import MediaLinks from '#lib/components/MediaLinks.svelte'
  import WorkCell from '#lib/components/WorkCell.svelte'
  import type { Media, Talk } from '#lib/types.ts'
  import { bestRecording, featuredFirst, presentationLink } from '#lib/works.ts'

  let { talk }: { talk: Talk } = $props()

  const versions = $derived(featuredFirst(talk.versions))
  const featuredVersion = $derived(versions[0])

  // The media of each event. A deck reused at several events is listed only the first time
  const versionsWithMedia = $derived.by(() => {
    const listedDecks: string[] = []

    return versions.map(version => ({
      version,
      events: version.presentations.map(presentation => {
        const videos = presentation.videoLinks ?? []
        const decks = (presentation.slidesLinks ?? []).filter(url => !listedDecks.includes(url))
        listedDecks.push(...decks)

        return {
          presentation,
          media: [
            ...videos.map((url, index): Media => ({ kind: 'video', url, part: videos.length > 1 ? index + 1 : undefined })),
            ...decks.map((url): Media => ({ kind: 'slides', url })),
          ],
        }
      }),
    }))
  })
</script>

<WorkCell
  title={featuredVersion.title}
  link={presentationLink(featuredVersion.presentations[0])}
  watchLink={bestRecording(talk)}
  topics={talk.topics}
  tech={talk.tech}
  section="talks"
  subject={talk.subject}
  self={talk}
>
  {#each versionsWithMedia as { version, events }, index (version)}
    {#if index > 0}
      <p class="notes">
        {version.language === featuredVersion.language ? 'Also as' : `Also in ${version.language}`}:
        <strong>{version.title}</strong>
      </p>
    {/if}
    <DatedList items={events} date={({ presentation }) => presentation.date}>
      {#snippet children({ presentation, media })}
        <span class="dash-separated">
          {#if presentation.eventName}
            <span><ExternalLink href={presentation.eventLink}>{presentation.eventName}</ExternalLink></span>
          {/if}
          {#if media.length > 0}
            <span><MediaLinks {media} /></span>
          {/if}
        </span>
      {/snippet}
    </DatedList>
  {/each}
</WorkCell>
