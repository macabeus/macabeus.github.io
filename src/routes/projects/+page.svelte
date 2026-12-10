<script lang="ts">
  import { asset } from '$app/paths'
  import { projectSubject } from '#lib/catalog.ts'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import GridImages from '#lib/components/GridImages.svelte'
  import GridWorks from '#lib/components/GridWorks.svelte'
  import RelatedLink from '#lib/components/RelatedLink.svelte'
  import type { Tech } from '#lib/types.ts'
  import type { PageProps } from './$types'

  // Stars and descriptions are read from GitHub when the site is built
  let { data }: PageProps = $props()

  type Project = {
    priority: number,
    link: string,
    /** The year it started */
    year: number,
    tech: Tech[],
  }

  const github = (repository: string) => `https://github.com/macabeus/${repository}`

  // Keys are the GitHub repository names, used to look up stars and descriptions
  const moreProjects: { [repositoryName: string]: Project } = {
    'kappa': {
      priority: 1,
      link: github('kappa'),
      year: 2025,
      tech: ['TypeScript', 'VS Code'],
    },
    'js-proposal-algebraic-effects': {
      priority: 2,
      link: github('js-proposal-algebraic-effects'),
      year: 2019,
      tech: ['JavaScript'],
    },
    'transmuter': {
      priority: 3,
      link: github('transmuter'),
      year: 2026,
      tech: ['TypeScript'],
    },
    'gba-kit': {
      priority: 4,
      link: github('gba-kit'),
      year: 2026,
      tech: ['TypeScript'],
    },
    'macro-compiler': {
      priority: 5,
      link: github('macro-compiler'),
      year: 2018,
      tech: ['Elixir'],
    },
    'react-gbajs': {
      priority: 6,
      link: github('react-gbajs'),
      year: 2021,
      tech: ['JavaScript', 'React'],
    },
    'fluent-typescript': {
      priority: 7,
      link: github('fluent-typescript'),
      year: 2020,
      tech: ['TypeScript'],
    },
    'rust-neander': {
      priority: 8,
      link: github('rust-neander'),
      year: 2018,
      tech: ['Rust', 'Virtual Machine'],
    },
  }

  const upstream = [
    { name: 'Babel', repository: 'babel/babel' },
    { name: 'isomorphic-git', repository: 'isomorphic-git/isomorphic-git' },
    { name: 'objdiff', repository: 'encounter/objdiff' },
    { name: 'Rocket.Chat for iOS', repository: 'RocketChat/Rocket.Chat.iOS' },
    { name: 'fluent.js', repository: 'projectfluent/fluent.js' },
    { name: 'The Battle for Wesnoth', repository: 'wesnoth/wesnoth' },
  ]

  const mergedIn = (repository: string) =>
    `https://github.com/${repository}/pulls?q=${encodeURIComponent('is:pr is:merged author:macabeus')}`

  const stars = (repository: string) => data.repositories[repository]?.stargazers_count
</script>

<style>
  .tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  .featured {
    margin-top: 2rem;
  }

  .featured h5 {
    margin-bottom: 0;
  }

  /* Role, year and adoption, kept small so they read as details of the project above them */
  .facts {
    margin-top: 0.25rem;
    font-size: 0.85rem;
    opacity: 0.75;
  }

  p :global(a) {
    text-decoration: underline;
  }
</style>

{#snippet facts(repository: string, text: string)}
  {@const count = stars(repository)}
  <p class="facts">{text}{#if count !== undefined}&nbsp;· ⭐ {count}{/if}</p>
{/snippet}

{#snippet related(link: string)}
  {@const found = projectSubject(link)}
  {#if found}
    <RelatedLink {...found} />
  {/if}
{/snippet}

<article>
  <h1>Featured Projects</h1>

  <GridImages
    columns={3}
    images={[
      {
        src: asset('mizuchi.webp'),
        alt: 'Mizuchi run report, showing the success rate of a decompilation run and the result of each function',
        caption: 'mizuchi',
      },
      {
        src: asset('asmlift.webp'),
        alt: 'asmlift benchmark report, with charts of how many functions it matches',
        caption: 'asmlift',
      },
      {
        src: asset('kappa.webp'),
        alt: 'VS Code with the extension Kappa showing a scatter chart of functions grouped by similarity',
        caption: 'kappa',
      },
      {
        src: asset('vscode-fluent.webp'),
        alt: 'VS Code with the extension vscode-fluent running',
        caption: 'vscode-fluent',
      },
      {
        src: asset('klo-gba-js.webp'),
        alt: "klo-gba.js website, showing a Game Boy Advance running Klonoa's game and a tilemap editor",
        caption: 'klo-gba.js',
      },
      {
        src: asset('macro-compiler.webp'),
        alt: 'Talk about MacroCompiler, with the slide showing the source code and its version compiled',
        caption: 'MacroCompiler',
      },
    ]}
  />

  <article class="featured">
    <h5><ExternalLink href="https://github.com/macabeus/mizuchi">mizuchi</ExternalLink></h5>
    {@render facts('mizuchi', 'Creator and maintainer · since 2026 · TypeScript')}

    <p>
      An agent pipeline for <strong>matching decompilation</strong>: turning assembly back into C that compiles
      to byte-for-byte identical machine code. It has an LLM write the code, compiles it, compares the result
      against the target binary and retries with the failure as context, orchestrating Claude, m2c,
      decomp-permuter and objdiff.
    </p>

    <p>
      Because a match is either byte-identical or not, every run has an objective pass or fail. I used that to
      <ExternalLink href="https://macabeus.medium.com/can-llms-really-do-matching-decompilation-i-tested-60-functions-to-find-out-4e39b0ae4288">benchmark
      models and prompts on 60 functions</ExternalLink> and published the results, failures included.
    </p>

    {@render related('https://github.com/macabeus/mizuchi')}
  </article>

  <article class="featured">
    <h5><ExternalLink href="https://github.com/macabeus/asmlift">asmlift</ExternalLink></h5>
    {@render facts('asmlift', 'Creator and maintainer · since 2026 · TypeScript')}

    <p>
      A matching decompiler: assembly in, C, C++ or Pascal out. Instead of asking an LLM to match one function
      at a time, I used an AI loop to design and keep improving a decompiler that matches functions
      programmatically.
    </p>

    <p>
      It has an online <ExternalLink href="https://macabeus.github.io/asmlift/">playground</ExternalLink> and a
      public <ExternalLink href="https://macabeus.github.io/asmlift/#view=benchmark">benchmark report</ExternalLink>
      that tracks how many functions it matches.
    </p>

    {@render related('https://github.com/macabeus/asmlift')}
  </article>

  <article class="featured">
    <h5><ExternalLink href="https://github.com/macabeus/vscode-fluent">vscode-fluent</ExternalLink></h5>
    {@render facts('vscode-fluent', 'Creator and maintainer · since 2020 · TypeScript · more than 18,000 installs')}

    <p>
      <strong>Fluent</strong> is Mozilla's programming language for natural-sounding translations.
    </p>

    <p>
      <strong>vscode-fluent</strong> is the
      <ExternalLink href="https://marketplace.visualstudio.com/items?itemName=macabeus.vscode-fluent">Visual Studio Code extension</ExternalLink>
      I wrote to improve the developer experience with it: it reports syntax errors, offers a code action to extract a string, and more.
    </p>

    {@render related('https://github.com/macabeus/vscode-fluent')}
  </article>

  <article class="featured">
    <h5><ExternalLink href="https://github.com/macabeus/klo-gba.js">klo-gba.js</ExternalLink></h5>
    {@render facts('klo-gba.js', 'Creator · 2019 · JavaScript')}

    <p>
      A level editor for the Game Boy Advance game <strong>Klonoa: Empire of Dreams</strong> that runs in the
      browser. I reverse engineered the game's level format to build it.
    </p>

    <p>
      Using this web tool, you can push the limits of this awesome game by customizing its maps and playing a custom ROM.
    </p>

    {@render related('https://github.com/macabeus/klo-gba.js')}
  </article>
</article>

<article>
  <h1>Contributions to Other Projects</h1>

  <p>
    I learned how to code by contributing to open source, which I have been doing since 2012. I have had
    pull requests merged into more than 30 projects that aren't mine, including:
    {#each upstream as { name, repository }, index (repository)}
      <ExternalLink href={mergedIn(repository)}>{name}</ExternalLink>{index < upstream.length - 1 ? ', ' : '.'}
    {/each}
  </p>
</article>

<article>
  <h1>More Projects</h1>

  <GridWorks works={moreProjects}>
    {#snippet children({ link, tech, year }, name)}
      {@const repository = data.repositories[name]}

      {#if repository?.description}
        <p>{repository.description}</p>
      {/if}

      <p>{year}{#if repository}&nbsp;· ⭐ {repository.stargazers_count}{/if}</p>

      <p class="tech">
        {#each tech as name (name)}
          <span class="chip filled">{name}</span>
        {/each}
      </p>

      {@render related(link)}
    {/snippet}
  </GridWorks>

  <p class="notes">
    Earlier work, 2017: the Apple TV libraries
    <ExternalLink href="https://github.com/macabeus/GridView">GridView</ExternalLink>,
    <ExternalLink href="https://github.com/macabeus/TvLightSegments">TvLightSegments</ExternalLink> and
    <ExternalLink href="https://github.com/macabeus/TvCodeScreen">TvCodeScreen</ExternalLink>, written in Swift.
  </p>
</article>
