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
    description: 'LLM agent pipelines for matching decompilation of retro games, where a byte-identical binary gives every run an objective pass or fail. The tools I built, how I benchmarked them, and what I learned.',
    links: [],
    projects: [
      {
        name: 'mizuchi',
        link: github('mizuchi'),
        description: 'Pipeline that has an LLM write C, compile it and retry until it matches the target binary',
      },
      {
        name: 'asmlift',
        link: github('asmlift'),
        description: 'Matching decompiler designed and iterated on by an AI loop, with a public benchmark',
      },
      {
        name: 'kappa',
        link: github('kappa'),
        description: 'VS Code extension with a prompt builder and an agent mode for decompiling functions',
      },
      {
        name: 'transmuter',
        link: github('transmuter'),
        description: 'Mutates nearly matching source until it compiles to a perfect match',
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
    description: 'The event I founded and organize for Portuguese-speaking audiences, about the fun side of Computer Engineering.',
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
