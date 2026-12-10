import subjects from '#lib/contents/subjects.ts'
import type { SubjectId } from '#lib/types.ts'

export const origin = 'https://macabeus.github.io'

export const fullName = 'Bruno Macabeus'
export const handle = 'macabeus'
export const tagline = 'I build developer tools and AI agent pipelines, and measure whether they work.'

/** The profiles that are mine, so search engines can tie the handle to the name */
export const profiles = [
  'https://github.com/macabeus',
  'https://linkedin.com/in/macabeus/',
  'https://bsky.app/profile/macabeus.bsky.social',
  'https://medium.com/@macabeus',
  'https://speakerdeck.com/macabeus',
  'https://stackoverflow.com/users/3440266/macabeus',
]

type PageMeta = { title: string, description: string }

const home: PageMeta = {
  title: `${fullName} (${handle}) · Software engineer`,
  description: `${fullName}, software engineer based in Portugal. ${tagline}`,
}

/** Keyed by pathname without the trailing slash */
const pages: Record<string, PageMeta> = {
  '/essays': {
    title: `Essays · ${fullName}`,
    description: `Articles and threads by ${fullName} on AI-assisted decompilation, reverse engineering, compilers, web development and career.`,
  },
  '/talks': {
    title: `Talks · ${fullName}`,
    description: `Talks by ${fullName} at conferences and meetups since 2016, including BruCON, Heapcon, H2HC and BalCCon, with recordings and slides.`,
  },
  '/podcast': {
    title: `Podcast · ${fullName}`,
    description: `GambiCast, the podcast hosted by ${fullName}, and guest appearances on other shows.`,
  },
  '/projects': {
    title: `Projects · ${fullName}`,
    description: `Open source by ${fullName}: AI agent pipelines for matching decompilation, VS Code extensions, compilers, and contributions to Babel, isomorphic-git and objdiff.`,
  },
  '/communities': {
    title: `Communities · ${fullName}`,
    description: `Developer communities organized by ${fullName}, including GambiConf.`,
  },
}

const withoutTrailingSlash = (pathname: string) => pathname.replace(/(?<=.)\/$/, '')

/** The address of a page as search engines should know it. Every page is served with a trailing slash */
export const canonicalUrl = (pathname: string): string => {
  const path = withoutTrailingSlash(pathname)
  return path === '/' ? `${origin}/` : `${origin}${path}/`
}

export const pageMeta = (pathname: string): PageMeta => {
  const path = withoutTrailingSlash(pathname)

  const subjectId = path.match(/^\/subjects\/([^/]+)$/)?.[1]
  if (subjectId && Object.hasOwn(subjects, subjectId)) {
    const { title, description } = subjects[subjectId as SubjectId]
    return { title: `${title} · ${fullName}`, description }
  }

  return pages[path] ?? home
}

export const samePage = (a: string, b: string): boolean => withoutTrailingSlash(a) === withoutTrailingSlash(b)
