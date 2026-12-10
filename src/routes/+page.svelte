<script lang="ts">
  import { resolve } from '$app/paths'
  import Avatar from '#lib/components/Avatar.svelte'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import subjects from '#lib/contents/subjects.ts'
  import talks from '#lib/contents/talks.ts'
  import { tagline } from '#lib/site.ts'
  import type { SubjectId } from '#lib/types.ts'

  const presentations = talks.flatMap(talk => talk.versions.flatMap(version => version.presentations))

  const subjectIds = Object.keys(subjects) as SubjectId[]

  /** My merged pull requests in someone else's repository */
  const mergedIn = (repository: string) =>
    `https://github.com/${repository}/pulls?q=${encodeURIComponent('is:pr is:merged author:macabeus')}`
</script>

<style>
  .tagline {
    font-size: 1.35rem;
    line-height: 1.4;
    color: var(--black);
  }

  ul {
    padding-left: 1.25rem;
    color: var(--text-color);
  }

  li {
    margin-top: 0.6rem;
  }

  .subjects {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0;
    list-style: none;
  }

  .subjects li {
    margin: 0;
  }

  a {
    text-decoration: underline;
  }
</style>

<article>
  <Avatar />

  <h1>Hello, I'm Bruno Macabeus! 🙋🏻‍♂️</h1>

  <p class="tagline">{tagline}</p>

  <p>
    I'm a software engineer based in Portugal, known as <strong>macabeus</strong> online.
    I'm a Sr. Full-Stack Engineer at Anima, where I work on Figma integrations, code generation and
    AI-powered app creation.
  </p>

  <ul>
    <li>
      <strong>AI agents and evals.</strong>
      I built <ExternalLink href="https://github.com/macabeus/mizuchi">mizuchi</ExternalLink>, a pipeline
      where an LLM writes C, compiles it and retries until the output matches a target binary byte for byte,
      and I <ExternalLink href="https://macabeus.medium.com/can-llms-really-do-matching-decompilation-i-tested-60-functions-to-find-out-4e39b0ae4288">benchmarked it on 60 functions</ExternalLink>.
      <a href={resolve('/subjects/[id]', { id: 'ai-decompilation' })}>Tools, articles and talks</a>.
    </li>
    <li>
      <strong>Developer tools.</strong>
      My VS Code extension <ExternalLink href="https://marketplace.visualstudio.com/items?itemName=macabeus.vscode-fluent">vscode-fluent</ExternalLink>
      has more than 18,000 installs, and I have written compilers, a virtual machine and a game level editor.
      <a href={resolve('/projects')}>Projects</a>.
    </li>
    <li>
      <strong>Open source.</strong>
      I have been contributing to open source since 2012, with pull requests merged into more than 40
      projects that aren't mine, including
      <ExternalLink href={mergedIn('babel/babel')}>Babel</ExternalLink>,
      <ExternalLink href={mergedIn('isomorphic-git/isomorphic-git')}>isomorphic-git</ExternalLink>,
      <ExternalLink href={mergedIn('encounter/objdiff')}>objdiff</ExternalLink> and the native iOS app of
      <ExternalLink href={mergedIn('RocketChat/Rocket.Chat.iOS')}>Rocket.Chat</ExternalLink>.
    </li>
    <li>
      <strong>Speaking.</strong>
      I have given {presentations.length} conference presentations since 2016, at BruCON, Heapcon, H2HC, BalCCon
      and others. <a href={resolve('/talks')}>Talks</a>.
    </li>
    <li>
      <strong>Community.</strong>
      Since 2021 I have organized <ExternalLink href="https://gambiconf.dev/">GambiConf</ExternalLink>, a
      conference about the fun side of Computer Engineering, and I host its podcast.
      <a href={resolve('/communities')}>Communities</a>.
    </li>
  </ul>

  <p>Explore by subject:</p>

  <ul class="subjects">
    {#each subjectIds as id (id)}
      <li><a class="chip" href={resolve('/subjects/[id]', { id })}>{subjects[id].title}</a></li>
    {/each}
  </ul>

  <p>
    Want to work together, discuss a project, or have me speak at your event? Email me:
    <a href="mailto:bruno.macabeus@gmail.com">bruno.macabeus@gmail.com</a>.
  </p>
</article>
