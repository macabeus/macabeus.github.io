<script lang="ts">
  import CirclePlay from '@lucide/svelte/icons/circle-play'
  import Headphones from '@lucide/svelte/icons/headphones'
  import Presentation from '@lucide/svelte/icons/presentation'
  import type { Media } from '#lib/types.ts'

  // Thin line icons, drawn in the text color so they sit in a sentence like a word
  let { kind }: { kind: Media['kind'] } = $props()

  const icons = { video: CirclePlay, slides: Presentation, audio: Headphones }
  const Icon = $derived(icons[kind])
</script>

<style>
  span {
    display: inline-flex;
    margin-right: 0.25em;
    vertical-align: -0.125em;
  }
</style>

<span aria-hidden="true"><Icon size="1em" strokeWidth={1.75} /></span>
