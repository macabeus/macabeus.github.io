import type { Subject, SubjectId } from '#lib/types.ts'

const github = (repository: string) => `https://github.com/macabeus/${repository}`

const subjects: Record<SubjectId, Subject> = {
  'gba-reverse-engineering': {
    title: 'Reverse engineering a Game Boy Advance game',
    description: 'Reverse engineering Klonoa: Empire of Dreams, and klo-gba.js, the level editor that came out of it.',
    links: [],
    projects: [
      {
        name: 'klo-gba.js',
        link: github('klo-gba.js'),
        description: "Reverse engineering tool for the Klonoa's GBA game",
      },
      {
        name: 'react-gbajs',
        link: github('react-gbajs'),
        description: 'GBA emulator on your React project',
      },
    ],
  },
  'ai-decompilation': {
    title: 'Game decompilation using AI',
    description: 'Using LLMs for matching decompilation of retro games, and the tools I built for it.',
    links: [],
    projects: [
      {
        name: 'mizuchi',
        link: github('mizuchi'),
        description: 'Forge C from the ashes of assembly',
      },
      {
        name: 'kappa',
        link: github('kappa'),
        description: 'Your decompiler buddy who lives on VS Code',
      },
      {
        name: 'transmuter',
        link: github('transmuter'),
        description: 'Mutate rough source into a perfect, golden match',
      },
    ],
  },
  'fluent': {
    title: 'Fluent',
    description: "Mozilla's programming language for natural-sounding translations, and the tools I built to work with it.",
    links: [{ label: 'projectfluent.org', url: 'https://projectfluent.org/' }],
    projects: [
      {
        name: 'vscode-fluent',
        link: github('vscode-fluent'),
        description: 'VS Code extension to work with Fluent',
      },
      {
        name: 'fluent-typescript',
        link: github('fluent-typescript'),
        description: 'Automatically generate TypeScript declarations for Fluent files',
      },
    ],
  },
  'gambiconf': {
    title: 'GambiConf',
    description: 'The event I organize for Portuguese-speaking audiences, about the fun side of Computer Engineering.',
    links: [{ label: 'gambiconf.dev', url: 'https://gambiconf.dev/' }],
    projects: [],
  },
  'compilers': {
    title: 'Compilers',
    description: 'How compilers work, explained by writing them.',
    links: [],
    projects: [
      {
        name: 'Macro Compiler',
        link: github('macro-compiler'),
        description: 'The compiler of EventMacro to OpenKore plugin',
      },
    ],
  },
}

export default subjects
