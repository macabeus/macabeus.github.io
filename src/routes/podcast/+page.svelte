<script lang="ts">
  import PodcastCell from '#lib/components/PodcastCell.svelte'
  import WorkList from '#lib/components/WorkList.svelte'
  import podcasts from '#lib/contents/podcasts.ts'
  import { podcastTitle } from '#lib/works.ts'
</script>

<article>
  <h1>Podcast</h1>

  <WorkList>
    {#each podcasts as podcast (podcastTitle(podcast))}
      <PodcastCell {podcast} />
    {/each}
  </WorkList>
</article>
