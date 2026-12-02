import { resolve } from '$app/paths'
import type { ResolvedPathname } from '$app/types'
import type { Topic } from '#lib/types.ts'

// A list with its own filters. Its filters live in the URL, so a filtered list can be linked to
const sections = {
  talks: { route: '/talks', paramPrefix: '', hash: '' },
  // Both lists on the essays page have filters, so their parameters must not collide
  posts: { route: '/essays', paramPrefix: 'posts-', hash: '#posts' },
  threads: { route: '/essays', paramPrefix: 'threads-', hash: '#threads' },
} as const

export type FilterSection = keyof typeof sections
export type EssaySection = Exclude<FilterSection, 'talks'>
export type FilterName = 'language' | 'topic' | 'only'

export const filterParam = (section: FilterSection, name: FilterName) =>
  `${sections[section].paramPrefix}${name}`

/** The section's page with the given filters */
export const sectionHref = (section: FilterSection, params: URLSearchParams): ResolvedPathname => {
  const { route, hash } = sections[section]
  const search = params.size > 0 ? `?${params}` : ''
  return resolve(`${route}${search}${hash}` as `${typeof route}?${string}`)
}

/** The section's list filtered to a single topic */
export const topicHref = (section: FilterSection, topic: Topic): ResolvedPathname =>
  sectionHref(section, new URLSearchParams({ [filterParam(section, 'topic')]: topic }))
