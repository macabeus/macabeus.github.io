<script lang="ts">
  import { page } from '$app/state'
  import { canonicalUrl, fullName, handle, origin, pageMeta, profiles } from '#lib/site.ts'

  const meta = $derived(pageMeta(page.url.pathname))
  const url = $derived(canonicalUrl(page.url.pathname))

  const image = `${origin}/share.png`
  const imageAlt = `${fullName}: developer tools and AI agent pipelines`

  // Ties the handle to the name, and this site to the profiles on other sites
  const person = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': fullName,
    'alternateName': handle,
    'url': `${origin}/`,
    'image': 'https://avatars.githubusercontent.com/u/9501115',
    'jobTitle': 'Software Engineer',
    'sameAs': profiles,
  }).replaceAll('<', '\\u003c')
</script>

<title>{meta.title}</title>
<meta name="description" content={meta.description} />
<meta name="author" content={fullName} />
<link rel="canonical" href={url} />

<meta property="og:title" content={meta.title} />
<meta property="og:url" content={url} />
<meta property="og:description" content={meta.description} />
<meta property="og:image" content={image} />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content={imageAlt} />
<meta property="og:type" content="website" />
<meta property="og:site_name" content={fullName} />

<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={meta.title} />
<meta name="twitter:description" content={meta.description} />
<meta name="twitter:image" content={image} />
<meta name="twitter:image:alt" content={imageAlt} />
<meta name="twitter:creator" content="@bmacabeus" />

<!-- eslint-disable-next-line svelte/no-at-html-tags -- built from constants above, with "<" escaped -->
{@html `<script type="application/ld+json">${person}</` + 'script>'}
