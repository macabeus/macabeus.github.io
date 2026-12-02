<script lang="ts">
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import MediaIcon from '#lib/components/MediaIcon.svelte'
  import type { Media } from '#lib/types.ts'

  // Each link says what it opens, so readers never have to guess whether it's a video, slides or a page
  let { media }: { media: Media[] } = $props()

  const names = { video: 'Video', slides: 'Slides', audio: 'Audio' }
</script>

<span class="dot-separated">
  {#each media as { kind, url, part } (url)}
    <span><ExternalLink href={url}><MediaIcon {kind} />{names[kind]}{part ? ` part ${part}` : ''}</ExternalLink></span>
  {/each}
</span>
