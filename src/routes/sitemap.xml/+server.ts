import subjects from '#lib/contents/subjects.ts'
import { canonicalUrl } from '#lib/site.ts'

export const prerender = true

const paths = [
  '/',
  '/essays',
  '/talks',
  '/podcast',
  '/projects',
  '/communities',
  ...Object.keys(subjects).map(id => `/subjects/${id}`),
]

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${canonicalUrl(path)}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
