import type { Repository } from '#lib/models/github.ts'

const PER_PAGE = 100

const fetchRepositories = async (): Promise<Repository[]> => {
  const repositories: Repository[] = []

  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/users/macabeus/repos?per_page=${PER_PAGE}&type=sources&page=${page}`,
      // Optional: a token raises the rate limit, which matters on shared build machines
      { headers: process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {} },
    )
    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`)
    }

    const pageRepositories = await response.json() as Repository[]
    repositories.push(...pageRepositories)

    if (pageRepositories.length < PER_PAGE) {
      return repositories
    }
  }
}

export default fetchRepositories
