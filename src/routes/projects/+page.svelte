<script lang="ts">
  import { onMount } from 'svelte'
  import { asset } from '$app/paths'
  import { projectSubject } from '#lib/catalog.ts'
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import GridImages from '#lib/components/GridImages.svelte'
  import GridWorks from '#lib/components/GridWorks.svelte'
  import RelatedLink from '#lib/components/RelatedLink.svelte'
  import type { Repository } from '#lib/models/github.ts'
  import fetchRepositories from '#lib/network/fetchRepositories.ts'
  import type { Tech } from '#lib/types.ts'

  type PetProject = {
    priority: number,
    link: string,
    tech: Tech[],
  }

  // Keys are the GitHub repository names, used to look up stars and descriptions
  const petProjects: { [repositoryName: string]: PetProject } = {
    'js-proposal-algebraic-effects': {
      priority: 1,
      link: 'https://github.com/macabeus/js-proposal-algebraic-effects',
      tech: ['JavaScript'],
    },
    'GridView': {
      priority: 2,
      link: 'https://github.com/macabeus/GridView',
      tech: ['Swift', 'Apple TV'],
    },
    'rust-neander': {
      priority: 3,
      link: 'https://github.com/macabeus/rust-neander',
      tech: ['Rust', 'Virtual Machine'],
    },
    'react-gbajs': {
      priority: 4,
      link: 'https://github.com/macabeus/react-gbajs',
      tech: ['TypeScript', 'React'],
    },
    'TvLightSegments': {
      priority: 5,
      link: 'https://github.com/macabeus/TvLightSegments',
      tech: ['Swift', 'Apple TV'],
    },
    'fluent-typescript': {
      priority: 6,
      link: 'https://github.com/macabeus/fluent-typescript',
      tech: ['TypeScript'],
    },
    'switch-folklore': {
      priority: 7,
      link: 'https://github.com/macabeus/switch-folklore',
      tech: ['TypeScript', 'C', 'React'],
    },
    'TvCodeScreen': {
      priority: 8,
      link: 'https://github.com/macabeus/TvCodeScreen',
      tech: ['Swift', 'Apple TV'],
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
  .tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
</style>

{#snippet related(link: string)}
  {@const found = projectSubject(link)}
  {#if found}
    <RelatedLink {...found} />
  {/if}
{/snippet}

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
    <h5><ExternalLink href="https://github.com/macabeus/klo-gba.js">klo-gba.js</ExternalLink></h5>

    <p>
      It's the level editor for <strong>Klonoa: Empire of Dreams</strong> game.
    </p>

    <p>
      Using this web tool, you can push the limits of this awesome game by customizing its maps and playing a custom ROM.
    </p>

    {@render related('https://github.com/macabeus/klo-gba.js')}
  </article>

  <article>
    <h5><ExternalLink href="https://github.com/macabeus/macro-compiler">Macro Compiler</ExternalLink></h5>

    <p>
      It's the compiler from EventMacro to an OpenKore plugin (a script written in Perl).
    </p>

    <p>
      EventMacro is the DSL used to automate the actions made on OpenKore – the bot used in the Ragnarok online game.
    </p>

    <p>
      The compiler outputs a script in Perl since OpenKore itself is written in Perl.
    </p>

    {@render related('https://github.com/macabeus/macro-compiler')}
  </article>

  <article>
    <h5><ExternalLink href="https://github.com/macabeus/vscode-fluent">vscode-fluent</ExternalLink></h5>

    <p>
      <strong>Fluent</strong> is Mozilla's programming language for natural-sounding translations.
    </p>

    <p>
      And <strong>vscode-fluent</strong> is the Visual Code Studio extension to improve developer experience while working
      with this language, offering features such as syntax errors, code action to extract a string, and much more!
    </p>

    {@render related('https://github.com/macabeus/vscode-fluent')}
  </article>
</article>

<article>
  <h1>Pet Open Source Projects</h1>

  <GridWorks works={petProjects}>
    {#snippet children({ link, tech }, name)}
      {@const repository = repositories.get(name)}

      {#if repository?.description}
        <p>{repository.description}</p>
      {/if}

      {#if repository}
        <p>⭐ {repository.stargazers_count}</p>
      {/if}

      <p class="tech">
        {#each tech as name (name)}
          <span class="chip filled">{name}</span>
        {/each}
      </p>

      {@render related(link)}
    {/snippet}
  </GridWorks>
</article>
