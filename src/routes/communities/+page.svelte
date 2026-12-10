<script lang="ts">
  import { asset } from '$app/paths'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import GridImages from '#lib/components/GridImages.svelte'
  import GridWorks from '#lib/components/GridWorks.svelte'
  import RelatedLink from '#lib/components/RelatedLink.svelte'

  const formerOrganizer = {
    Pylestras: {
      priority: 1,
      link: 'https://web.archive.org/web/20220817104123/http://www.pylestras.org/',
      description: "I was an organizer of the Python community in the city of Fortaleza.",
    },
    CocoaHeads: {
      priority: 1,
      link: 'https://github.com/CocoaHeadsBrasil',
      description: 'I was the organizer for the Apple-related technology community in Fortaleza city.',
    },
  }
</script>

<GridImages
  images={[
    {
      src: asset('pylestras.jpg'),
      alt: 'Photo showing a packed auditorium watching a speaker lecturing',
      caption: 'XIV Pylestras',
    },
    {
      src: asset('cocoaheads.png'),
      alt: 'Ending photo of an event with everyone',
      caption: '10th CocoaHeads Fortaleza',
    },
    {
      src: asset('cocoaheads-2.jpg'),
      alt: 'Photo showing a packed auditorium at the start of the event',
      caption: '10th CocoaHeads Fortaleza',
    },
  ]}
/>

<article>
  <h1>Organizer</h1>

  <article>
    <h5><ExternalLink href="https://gambiconf.dev/">GambiConf</ExternalLink></h5>

    <p>
      I founded and organize <strong>GambiConf</strong>, an event focused on Portuguese-speaking audiences inspired
      by <ExternalLink href="https://bangbangcon.com/">!!Con</ExternalLink> to bring the fun
      side of Computer Engineering — the one we usually won't learn and use in our day-to-day work.
    </p>

    <p>
      Think of it as a place where the speakers can share unusual pet projects and mind-blowing stuff, like
      running DOOM in an oscilloscope or fluid computing.
    </p>

    <RelatedLink subject="gambiconf" />
  </article>
</article>

<article>
  <h1>Former Organizer</h1>

  <GridWorks works={formerOrganizer}>
    {#snippet children({ description })}
      <p>{description}</p>
    {/snippet}
  </GridWorks>
</article>
