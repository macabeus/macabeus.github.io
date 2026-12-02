<script lang="ts">
  import { onMount } from 'svelte'
  import { asset } from '$app/paths'
  import GridImages from '#lib/components/GridImages.svelte'
  import GridWorks from '#lib/components/GridWorks.svelte'
  import type { Repository } from '#lib/models/github.ts'
  import fetchRepositories from '#lib/network/fetchRepositories.ts'

  type PetProject = {
    priority: number,
    link: string,
    tags: string[],
  }

  // Keys are the GitHub repository names, used to look up stars and descriptions
  const petProjects: { [repositoryName: string]: PetProject } = {
    'js-proposal-algebraic-effects': {
      priority: 1,
      link: 'https://github.com/macabeus/js-proposal-algebraic-effects',
      tags: ['JS'],
    },
    'GridView': {
      priority: 2,
      link: 'https://github.com/macabeus/GridView',
      tags: ['Swift', 'Apple TV'],
    },
    'rust-neander': {
      priority: 3,
      link: 'https://github.com/macabeus/rust-neander',
      tags: ['Rust', 'Virtual Machine'],
    },
    'react-gbajs': {
      priority: 4,
      link: 'https://github.com/macabeus/react-gbajs',
      tags: ['TS', 'React'],
    },
    'TvLightSegments': {
      priority: 5,
      link: 'https://github.com/macabeus/js-TvLightSegments',
      tags: ['Swift', 'Apple TV'],
    },
    'fluent-typescript': {
      priority: 6,
      link: 'https://github.com/macabeus/js-proposal-fluent-typescript',
      tags: ['TS'],
    },
    'switch-folklore': {
      priority: 7,
      link: 'https://github.com/macabeus/js-switch-folklore',
      tags: ['TS', 'C', 'React'],
    },
    'TvCodeScreen': {
      priority: 8,
      link: 'https://github.com/macabeus/TvCodeScreen',
      tags: ['Swift', 'Apple TV'],
    },
  }

  let repositories: Map<string, Repository> = $state.raw(new Map())

  onMount(async () => {
    try {
      const allRepositories = await fetchRepositories()
      repositories = new Map(allRepositories.map(repository => [repository.name, repository]))
    } catch {
      // Stars and descriptions are a nice-to-have: keep the static content if GitHub is unavailable (e.g. rate-limited)
    }
  })
</script>

<style>
  .tag ~ .tag::before {
    content: ', '
  }
</style>

<article>
  <h1>Highlighted Open Source Projects</h1>

  <GridImages
    images={[
      {
        src: asset('klo-gba-js.png'),
        alt: "klo-gba.js website, showing a Game Boy Advance running Klonoa's game and a tilemap editor",
        caption: 'klo-gba.js',
      },
      {
        src: asset('macro-compiler.png'),
        alt: 'Talk about MacroCompiler, with the slide showing the source code and its version compiled',
        caption: 'MacroCompiler',
      },
      {
        src: asset('vscode-fluent.png'),
        alt: 'VSCode with the extension vscode-fluent running',
        caption: 'vscode-fluent',
      },
    ]}
  />

  <article>
    <h5><a href="https://github.com/macabeus/klo-gba.js" target="_blank" rel="noopener noreferrer">klo-gba.js</a></h5>

    <p>
      It's the level editor for <strong>Klonoa: Empire of Dreams</strong> game.
    </p>

    <p>
      Using this web tool, you can push the limits of this awesome game by customizing its maps and playing a custom ROM.
    </p>
  </article>

  <article>
    <h5><a href="https://github.com/macabeus/macro-compiler" target="_blank" rel="noopener noreferrer">Macro Compiler</a></h5>

    <p>
      It's the compiler from EventMacro to an OpenKore plugin (a script written in Perl).
    </p>

    <p>
      EventMacro is the DSL used to automate the actions made on OpenKore – the bot used in the Ragnarok online game.
    </p>

    <p>
      The compiler outputs a script in Perl since OpenKore itself is written in Perl.
    </p>
  </article>

  <article>
    <h5><a href="https://github.com/macabeus/vscode-fluent" target="_blank" rel="noopener noreferrer">vscode-fluent</a></h5>

    <p>
      <strong>Fluent</strong> is Mozilla's programming language for natural-sounding translations.
    </p>

    <p>
      And <strong>vscode-fluent</strong> is the Visual Code Studio extension to improve developer experience while working
      with this language, offering features such as syntax errors, code action to extract a string, and much more!
    </p>
  </article>
</article>

<article>
  <h1>Pet Open Source Projects</h1>

  <GridWorks works={petProjects}>
    {#snippet children({ tags }, name)}
      {@const repository = repositories.get(name)}

      {#if repository?.description}
        <p>{repository.description}</p>
      {/if}

      {#if repository}
        <p>⭐ {repository.stargazers_count}</p>
      {/if}

      <p>
        {#each tags as tag (tag)}
          <span class="tag">{tag}</span>
        {/each}
      </p>
    {/snippet}
  </GridWorks>
</article>
