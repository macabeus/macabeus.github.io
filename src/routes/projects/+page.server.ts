import fetchRepositories from '#lib/network/fetchRepositories.ts'
import type { Repository } from '#lib/models/github.ts'
import type { PageServerLoad } from './$types'

// Asked once per build (or per dev server run), so visitors never call the GitHub API themselves
let repositories: Promise<Repository[]> | undefined

export const load: PageServerLoad = async () => {
  repositories ??= fetchRepositories()

  try {
    const all = await repositories
    return {
      repositories: Object.fromEntries(
        all.map(({ name, description, stargazers_count }) => [name, { name, description, stargazers_count }])
      ) as Record<string, Repository>,
    }
  } catch (error) {
    // Stars and descriptions are a nice-to-have: the page still builds if GitHub is unavailable (e.g. rate-limited)
    console.warn(`Projects page built without GitHub data: ${String(error)}`)
    repositories = undefined
    return { repositories: {} as Record<string, Repository> }
  }
}
