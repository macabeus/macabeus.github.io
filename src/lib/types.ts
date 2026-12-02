export type Language = 'English' | 'Portuguese' | 'Spanish'

/** What a work is about. A topic becomes a filter once enough works across the site share it */
export type Topic =
  | 'Reverse Engineering'
  | 'AI'
  | 'Compilers & Languages'
  | 'Web'
  | 'Architecture'
  | 'Security'
  | 'Community'
  | 'Career'
  | 'Culture'
  | 'Distributed Systems'
  | 'Localization'
  | 'Mobile'
  | 'Tooling'

/** Languages, platforms and tools a work uses. Shown as labels, never as filters */
export type Tech =
  | 'JavaScript'
  | 'TypeScript'
  | 'React'
  | 'C'
  | 'Rust'
  | 'Elixir'
  | 'Swift'
  | 'Python'
  | 'GraphQL'
  | 'IPFS'
  | 'LOGO'
  | 'Git'
  | 'VS Code'
  | 'Apple TV'
  | 'Virtual Machine'

/** A subject has its own page gathering every talk, post, podcast, paper and project about it */
export type SubjectId = 'gba-reverse-engineering' | 'ai-decompilation' | 'fluent' | 'gambiconf' | 'compilers'

export type Project = {
  name: string,
  link: string,
  description: string,
}

export type Subject = {
  title: string,
  description: string,
  links: { label: string, url: string }[],
  projects: Project[],
}

/** How a work is classified and grouped */
export type Classification = {
  topics: Topic[],
  tech?: Tech[],
  subject?: SubjectId,
}

/** A single written piece: an article, a thread, a chapter of a series */
export type Publication = {
  title: string,
  date: string,
  language: Language,
  link: string,
}

/** A piece of writing, possibly translated. The English edition is the one featured, else the first */
export type Post = {
  kind: 'post',
  editions: [Publication, ...Publication[]],
} & Classification

/** One part of a series. Its language is the series edition's */
export type Chapter = Omit<Publication, 'language'>

/** A series in one language. A translation may not have every chapter yet */
export type SeriesEdition = {
  title: string,
  language: Language,
  chapters: [Chapter, ...Chapter[]],
}

/** Standalone pieces published as numbered chapters, possibly translated. The English edition is the one featured, else the first */
export type Series = {
  kind: 'series',
  editions: [SeriesEdition, ...SeriesEdition[]],
} & Classification

export type Essay = Post | Series

export type Paper = {
  title: string,
  date: string,
  eventName: string,
  paperLink: string,
  eventLink: string,
} & Classification

/** One time a talk was given */
export type Presentation = {
  /** Unknown for a few older events */
  date?: string,
  /** Unknown when only the slides are left */
  eventName?: string,
  eventLink?: string,
  /** More than one when the recording is split in parts */
  videoLinks?: string[],
  slidesLinks?: string[],
}

/** A talk in one language and with one title. The first presentation is the one featured. */
export type TalkVersion = {
  title: string,
  language: Language,
  presentations: [Presentation, ...Presentation[]],
}

/** A talk, possibly given in other languages or under other titles. The first English version is the one featured, else the first */
export type Talk = {
  versions: [TalkVersion, ...TalkVersion[]],
} & Classification

export type PodcastEpisode = {
  title: string,
  date: string,
  language: Language,
  videoLink?: string,
  audioLink?: string,
}

/** An episode of a show I host. It can be about a subject other than its show's */
export type HostedEpisode = PodcastEpisode & { subject?: SubjectId }

/** A show I host, listed as one entry with its episodes in order */
export type PodcastShow = {
  kind: 'host',
  title: string,
  link: string,
  episodes: [HostedEpisode, ...HostedEpisode[]],
} & Classification

/** An episode of someone else's show */
export type PodcastAppearance = {
  kind: 'guest',
  show: string,
  episode: PodcastEpisode,
} & Classification

export type Podcast = PodcastShow | PodcastAppearance

/** A link to a recording, a deck or an audio file, shown with an icon that says which */
export type Media = {
  kind: 'video' | 'slides' | 'audio',
  url: string,
  /** Its number when a recording is split in parts */
  part?: number,
}
