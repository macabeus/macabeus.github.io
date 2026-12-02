// Questions that need every work on the site at once
import { posts, threads } from '#lib/contents/essays.ts'
import papers from '#lib/contents/papers.ts'
import podcasts from '#lib/contents/podcasts.ts'
import subjects from '#lib/contents/subjects.ts'
import talks from '#lib/contents/talks.ts'
import type { HostedEpisode, Project, PodcastShow, SubjectId, Topic } from '#lib/types.ts'

/** A topic shared by fewer works would be a filter that only ever finds one or two of them */
const minimumWorksForFilter = 3

const topicCounts = new Map<Topic, number>()
for (const work of [...posts, ...threads, ...talks, ...podcasts, ...papers]) {
  for (const topic of work.topics) {
    topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1)
  }
}

export const filterableTopics: ReadonlySet<Topic> = new Set(
  [...topicCounts].filter(([, count]) => count >= minimumWorksForFilter).map(([topic]) => topic)
)

export const subjectContents = (id: SubjectId) => ({
  talks: talks.filter(talk => talk.subject === id),
  posts: posts.filter(essay => essay.subject === id),
  threads: threads.filter(essay => essay.subject === id),
  podcasts: podcasts.filter(podcast => podcast.subject === id),
  /** Episodes on this subject from shows that are about something else */
  episodes: podcasts.flatMap(podcast =>
    podcast.kind === 'host' && podcast.subject !== id
      ? podcast.episodes.filter(episode => episode.subject === id).map(episode => ({ show: podcast, episode }))
      : []
  ) satisfies { show: PodcastShow, episode: HostedEpisode }[],
  papers: papers.filter(paper => paper.subject === id),
  projects: subjects[id].projects,
})

/** e.g. "1 talk · 2 projects": what else is on a subject, leaving out the work it's shown next to */
export const relatedSummary = (id: SubjectId, self?: object): string => {
  const contents = subjectContents(id)
  const others = (list: object[]) => list.filter(item => item !== self).length
  const counts: [number, string][] = [
    [others(contents.talks), 'talk'],
    [others(contents.posts), 'post'],
    [others(contents.threads), 'thread'],
    [others(contents.podcasts) + others(contents.episodes.map(({ episode }) => episode)), 'podcast'],
    [others(contents.papers), 'paper'],
    [others(contents.projects), 'project'],
  ]
  return counts
    .filter(([count]) => count > 0)
    .map(([count, noun]) => `${count} ${noun}${count > 1 ? 's' : ''}`)
    .join(' · ')
}

/** The subject a project belongs to, with the project itself so it isn't counted next to itself */
export const projectSubject = (link: string): { subject: SubjectId, self: Project } | undefined => {
  for (const [subject, { projects }] of Object.entries(subjects) as [SubjectId, (typeof subjects)[SubjectId]][]) {
    const self = projects.find(project => project.link === link)
    if (self) {
      return { subject, self }
    }
  }
}
