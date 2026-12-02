import type { Essay, Language, Podcast, Presentation, Talk } from '#lib/types.ts'

const unique = <T>(values: T[]): T[] => [...new Set(values)]

/** Editions or versions with the featured one first: English reaches the most readers. The rest keep their order */
export const featuredFirst = <T extends { language: Language }>(items: [T, ...T[]]): [T, ...T[]] => [
  ...items.filter(item => item.language === 'English'),
  ...items.filter(item => item.language !== 'English'),
] as [T, ...T[]]

export const essayTitle = (essay: Essay): string =>
  featuredFirst<{ title: string, language: Language }>(essay.editions)[0].title

export const talkTitle = (talk: Talk): string => featuredFirst(talk.versions)[0].title

export const podcastTitle = (podcast: Podcast): string =>
  podcast.kind === 'host' ? podcast.title : podcast.episode.title

export const essayLanguages = (essay: Essay): Language[] =>
  unique(essay.editions.map(edition => edition.language))

export const talkLanguages = (talk: Talk): Language[] =>
  unique(talk.versions.map(version => version.language))

/** The best link to a presentation: its recording, else its slides, else the event */
export const presentationLink = (presentation: Presentation): string | undefined =>
  presentation.videoLinks?.[0] ?? presentation.slidesLinks?.[0] ?? presentation.eventLink

/** The first recording, in the order the talk shows its versions and events */
export const bestRecording = (talk: Talk): string | undefined =>
  featuredFirst(talk.versions)
    .flatMap(version => version.presentations)
    .find(presentation => presentation.videoLinks?.length)?.videoLinks?.[0]

export const hasRecording = (talk: Talk): boolean => bestRecording(talk) !== undefined
