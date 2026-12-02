import type { Essay } from '#lib/types.ts'

const threadReader = (id: string) => `https://threadreaderapp.com/thread/${id}.html`
const bluesky = (postId: string) => `https://bsky.app/profile/macabeus.bsky.social/post/${postId}`
const x = (statusId: string) => `https://x.com/bmacabeus/status/${statusId}`

/** Articles published on a blog */
export const posts: Essay[] = [
  {
    kind: 'series',
    editions: [
      {
        title: 'Reverse engineering a GameBoy Advance game — Complete Guide',
        language: 'English',
        chapters: [
          {
            title: 'Introduction',
            date: '2019-07-12',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-introduction-ec185bd8e02',
          },
          {
            title: 'Let’s Stretch the Bridge!',
            date: '2019-08-02',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-lets-stretch-the-bridge-part-1-26124b74be09',
          },
          {
            title: 'Understanding the Mischievous DMA',
            date: '2019-08-08',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-understanding-the-mischievous-dma-part-2-d2acf8306fc6',
          },
          {
            title: 'Understanding the Game Physics',
            date: '2019-09-06',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-understanding-the-game-physics-part-3-5b8dd3d91554',
          },
          {
            title: 'Where is the Tilemap in the ROM?',
            date: '2019-11-07',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-where-is-the-tilemap-in-the-rom-part-4-aba5929ec1b6',
          },
          {
            title: 'Let There be Tilemap!',
            date: '2019-11-30',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-let-there-be-tilemap-part-5-dbe63f866773',
          },
          {
            title: 'Extracting the Objects from the Level',
            date: '2020-04-02',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-extracting-the-objects-from-the-level-part-6-9af59c047164',
          },
          {
            title: 'Let’s Paint our Website!',
            date: '2020-10-09',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-lets-paint-our-website-part-7-aafb7813eedc',
          },
          {
            title: 'Saving the custom level',
            date: '2021-02-10',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-saving-the-custom-level-part-8-1b9fd7c24790',
          },
          {
            title: 'And so? What did we get?',
            date: '2021-03-10',
            link: 'https://macabeus.medium.com/reverse-engineering-a-gameboy-advance-game-and-so-what-did-we-get-final-part-162e595cfcc8',
          },
        ],
      },
      {
        title: 'Engenharia reversa num jogo de Gameboy Advance — Guia Completo',
        language: 'Portuguese',
        chapters: [
          {
            title: 'Introdução',
            date: '2019-06-28',
            link: 'https://macabeus.medium.com/pt-br-engenharia-reversa-num-jogo-de-gameboy-advance-introdu%C3%A7%C3%A3o-21ebffe2f794',
          },
          {
            title: 'Vamos esticar a ponte!',
            date: '2019-07-02',
            link: 'https://macabeus.medium.com/pt-br-engenharia-reversa-no-gba-vamos-esticar-a-ponte-parte-1-8049fb1c31f2',
          },
          {
            title: 'Entendendo o sapeca DMA',
            date: '2019-07-03',
            link: 'https://macabeus.medium.com/pt-br-engenharia-reversa-no-gba-entendendo-o-sapeca-dma-parte-2-e478f4bd5ce1',
          },
          {
            title: 'Entendendo a física do jogo',
            date: '2019-07-05',
            link: 'https://macabeus.medium.com/engenharia-reversa-no-gba-entendendo-a-f%C3%ADsica-do-jogo-parte-3-ca54004c46c3',
          },
          {
            title: 'Onde está o tilemap na ROM?',
            date: '2019-07-06',
            link: 'https://macabeus.medium.com/engenharia-reversa-no-gba-onde-est%C3%A1-o-tilemap-na-rom-parte-4-d7616ae8075d',
          },
          {
            title: 'Faça-se o tilemap!',
            date: '2019-07-06',
            link: 'https://macabeus.medium.com/engenharia-reversa-no-gba-fa%C3%A7a-se-o-tilemap-parte-5-1b08f1ccc2f3',
          },
          {
            title: 'Extraindo os objetos da fase',
            date: '2019-09-21',
            link: 'https://macabeus.medium.com/engenharia-reversa-no-gba-extraindo-os-objetos-da-fase-parte-6-cb83cdf8b83f',
          },
          {
            title: 'Bora pintar o nosso site',
            date: '2019-11-13',
            link: 'https://macabeus.medium.com/engenharia-reversa-no-gba-bora-pintar-o-nosso-site-parte-7-cd11babe45ef',
          },
          {
            title: 'Salvando a fase customizada',
            date: '2019-11-16',
            link: 'https://macabeus.medium.com/engenharia-reversa-num-jogo-de-gameboy-advance-salvando-a-fase-customizada-parte-8-7f765aa79b0',
          },
          {
            title: 'E aí? O que obtemos?',
            date: '2019-12-18',
            link: 'https://macabeus.medium.com/engenharia-reversa-num-jogo-de-gameboy-advance-e-a%C3%AD-o-que-obtemos-parte-final-9fc30311f22e',
          },
        ],
      },
      {
        title: 'Ingeniería inversa de un juego de Game Boy Advance — Guía Completa',
        language: 'Spanish',
        chapters: [
          {
            title: 'Introducción',
            date: '2021-03-07',
            link: 'https://macabeus.medium.com/ingenier%C3%ADa-inversa-de-un-juego-de-game-boy-advance-gu%C3%ADa-completa-dd5167f70263',
          },
          {
            title: '¡Vamos a alargar el puente!',
            date: '2021-03-09',
            link: 'https://macabeus.medium.com/ingenier%C3%ADa-inversa-de-un-juego-de-game-boy-advance-vamos-a-alargar-el-puente-parte-1-85f91c666307',
          },
          {
            title: 'Entendiendo a la traviesa DMA',
            date: '2021-03-16',
            link: 'https://macabeus.medium.com/ingenier%C3%ADa-inversa-de-un-juego-de-game-boy-advance-entendiendo-a-la-traviesa-dma-parte-2-410774f73753',
          },
        ],
      },
    ],
    topics: ['Reverse Engineering'],
    tech: ['JavaScript'],
    subject: 'gba-reverse-engineering',
  },
  {
    kind: 'series',
    editions: [
      {
        title: 'Development Journey on Game Decompilation Using AI',
        language: 'English',
        chapters: [
          {
            title: 'Development Journey on Game Decompilation Using AI',
            date: '2025-05-05',
            link: 'https://macabeus.medium.com/game-decompilation-using-ai-4d47b65f8852',
          },
          {
            title: 'Using AI for Matching Decompilation of an Entire Module',
            date: '2025-05-20',
            link: 'https://macabeus.medium.com/development-journey-on-game-decompilation-using-ai-part-2-9ec63a95e963',
          },
          {
            title: 'Building a VS Code Extension to Automate Matching Decompilation',
            date: '2025-07-26',
            link: 'https://macabeus.medium.com/development-journey-on-game-decompilation-using-ai-part-3-a0a322e0d274',
          },
          {
            title: 'Can LLMs Really Do Matching Decompilation? I Tested 60 Functions to Find Out',
            date: '2026-03-10',
            link: 'https://macabeus.medium.com/can-llms-really-do-matching-decompilation-i-tested-60-functions-to-find-out-4e39b0ae4288',
          },
          {
            title: 'Fable 5: Does the smartest LLM decompile better?',
            date: '2026-07-07',
            link: 'https://macabeus.medium.com/fable-5-does-the-smartest-llm-decompile-better-ebb42f67c784',
          },
          {
            title: 'Starting a Decompilation Project from Zero: Claude Code and 51% of a 2001 GBA Game',
            date: '2026-08-17',
            link: 'https://macabeus.medium.com/starting-a-decompilation-project-from-zero-claude-code-and-51-of-a-2001-gba-game-a9a75a4c1487',
          },
        ],
      },
    ],
    topics: ['Reverse Engineering', 'AI'],
    tech: ['C'],
    subject: 'ai-decompilation',
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'GambiConf 2025 - Relatório da 5ª Edição + Faça sua própria GambiConf!',
        date: '2025-12-12',
        language: 'Portuguese',
        link: 'https://gambiconf.substack.com/p/gambiconf-2025-relatorio-da-5-edicao',
      },
    ],
    topics: ['Community'],
    subject: 'gambiconf',
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'GambiConf — Why do we need a new tech event?',
        date: '2022-04-16',
        language: 'English',
        link: 'https://macabeus.medium.com/gambiconf-why-do-we-need-a-new-tech-event-4ff3302cf3d',
      },
      {
        title: 'GambiConf — Por que precisamos de um novo evento tech?',
        date: '2023-08-14',
        language: 'Portuguese',
        link: 'https://macabeus.medium.com/gambiconf-por-que-precisamos-de-um-novo-evento-tech-c9e5e6103621',
      },
    ],
    topics: ['Community'],
    subject: 'gambiconf',
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Introducing Frontier\'s New Feature: Code Injection',
        date: '2024-07-25',
        language: 'English',
        link: 'https://animaapp.com/blog/product-updates/introducing-frontiers-new-feature-code-injection/',
      },
    ],
    topics: ['Tooling'],
    tech: ['VS Code'],
  },
]

/** Threads posted on social media, newest first */
export const threads: Essay[] = [
  {
    kind: 'post',
    editions: [
      {
        title: 'Dois códigos em C que produzem o mesmo assembly',
        date: '2026-08-04',
        language: 'Portuguese',
        link: bluesky('3msbqiz57rc2x'),
      },
    ],
    topics: ['Compilers & Languages'],
    tech: ['C'],
    subject: 'compilers',
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'O acidente radiológico de Goiânia, pelo relatório da AIEA',
        date: '2026-03-23',
        language: 'Portuguese',
        link: bluesky('3mhqu6wnrss2b'),
      },
    ],
    topics: ['Culture'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Programação Orientada a Aspectos',
        date: '2025-11-20',
        language: 'Portuguese',
        link: bluesky('3m63hofjqa22u'),
      },
    ],
    topics: ['Architecture'],
  },
  {
    kind: 'series',
    editions: [
      {
        title: 'Charadinhas de JS',
        language: 'Portuguese',
        chapters: [
          {
            title: 'setTimeout com Infinity',
            date: '2021-02-06',
            link: x('1358068798675443712'),
          },
          {
            title: 'TS: precedência em Array<() => void | null>',
            date: '2021-02-07',
            link: x('1358479917659348993'),
          },
          {
            title: 'Empty slots, forEach e slice',
            date: '2021-02-09',
            link: x('1359197879307501568'),
          },
          {
            title: 'CSS: margin-top em porcentagem',
            date: '2021-03-11',
            link: x('1370123885832593409'),
          },
          {
            title: 'includes com NaN e -0',
            date: '2021-04-02',
            link: x('1378007389916561410'),
          },
          {
            title: 'window no Node.js',
            date: '2021-05-21',
            link: x('1395695312552009729'),
          },
          {
            title: 'Aplicação parcial com bind',
            date: '2021-06-22',
            link: x('1407298632861245440'),
          },
          {
            title: 'Índice BigInt e length',
            date: '2021-06-28',
            link: x('1409614776469229573'),
          },
          {
            title: 'Reflect.has e hasOwnProperty',
            date: '2021-07-10',
            link: x('1413898273686007809'),
          },
          {
            title: 'this num método passado ao setTimeout',
            date: '2021-07-28',
            link: x('1420341429293965315'),
          },
          {
            title: 'Keywords reservadas',
            date: '2021-09-06',
            link: x('1434838838757793792'),
          },
          {
            title: 'Object.seal num array com empty slots',
            date: '2022-01-24',
            link: x('1485628279180693508'),
          },
          {
            title: 'Symbol no JSON.stringify e em template string',
            date: '2022-05-27',
            link: x('1530207334055743488'),
          },
          {
            title: 'Lendo o body do fetch duas vezes',
            date: '2022-06-19',
            link: x('1538487484367220741'),
          },
          {
            title: 'Ternários e o operador vírgula',
            date: '2023-04-10',
            link: x('1645363341504700417'),
          },
          {
            title: 'TS: interseção de tipos',
            date: '2023-04-27',
            link: x('1651533939935178759'),
          },
          {
            title: 'name = { prop: "foo" } no browser',
            date: '2024-10-25',
            link: bluesky('3l7ek7bzlm72w'),
          },
          {
            title: 'a[-1] e findIndex',
            date: '2025-09-11',
            link: bluesky('3lykqwnvcyc2o'),
          },
          {
            title: 'a["0"], a[-0] e a["-0"]',
            date: '2025-09-12',
            link: bluesky('3lynzj3s5us2m'),
          },
          {
            title: 'Objetos sem protótipo e Object.groupBy',
            date: '2025-10-28',
            link: bluesky('3m4bdnhcugc2s'),
          },
        ],
      },
    ],
    topics: ['Web'],
    tech: ['JavaScript', 'TypeScript'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Comandos de Git que valem a pena conhecer',
        date: '2025-02-05',
        language: 'Portuguese',
        link: bluesky('3lhhdd66v3223'),
      },
    ],
    topics: ['Tooling'],
    tech: ['Git'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'A profissão de programador vai acabar devido à AI?',
        date: '2024-12-22',
        language: 'Portuguese',
        link: bluesky('3ldubdkouts2b'),
      },
    ],
    topics: ['Career', 'AI'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Como obtive o Cartão de Cidadão de Portugal pelo Estatuto de Igualdade',
        date: '2022-06-18',
        language: 'Portuguese',
        link: threadReader('1538206404800036864'),
      },
    ],
    topics: ['Career'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Please, avoid weak password policies',
        date: '2022-04-15',
        language: 'English',
        link: threadReader('1514996591920398338'),
      },
    ],
    topics: ['Security'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Arrays como chave de objetos em JS',
        date: '2022-04-06',
        language: 'Portuguese',
        link: threadReader('1511680147816124423'),
      },
    ],
    topics: ['Web'],
    tech: ['JavaScript'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Linguagens de programação esotérica',
        date: '2021-11-28',
        language: 'Portuguese',
        link: threadReader('1464949241906970625'),
      },
    ],
    topics: ['Compilers & Languages'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Diferenças entre o português de Portugal e do Brasil',
        date: '2021-11-11',
        language: 'Portuguese',
        link: threadReader('1458930200524247040'),
      },
    ],
    topics: ['Culture'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Curiosidades sobre a língua portuguesa',
        date: '2021-05-05',
        language: 'Portuguese',
        link: threadReader('1389916098393526273'),
      },
    ],
    topics: ['Culture'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Como meu TCC virou um paper',
        date: '2021-04-23',
        language: 'Portuguese',
        link: threadReader('1385550687384350720'),
      },
    ],
    topics: ['Security', 'Career'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'O que acontece quando mandamos o compilador executar?',
        date: '2021-03-24',
        language: 'Portuguese',
        link: threadReader('1374657176682250240'),
      },
    ],
    topics: ['Compilers & Languages'],
    subject: 'compilers',
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Como criar foco enquanto desenvolve um projeto pessoal?',
        date: '2021-03-19',
        language: 'Portuguese',
        link: threadReader('1372864008232001537'),
      },
    ],
    topics: ['Career'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Como começar a programar?',
        date: '2021-02-04',
        language: 'Portuguese',
        link: threadReader('1357414037227769859'),
      },
    ],
    topics: ['Career'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Furry e furry fandom',
        date: '2021-01-22',
        language: 'Portuguese',
        link: threadReader('1352731921034457089'),
      },
    ],
    topics: ['Culture'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Vocaloid, utau, e utaite',
        date: '2021-01-17',
        language: 'Portuguese',
        link: threadReader('1350744832369680386'),
      },
    ],
    topics: ['Culture'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Processo de residência para Portugal',
        date: '2020-12-26',
        language: 'Portuguese',
        link: threadReader('1342921569778233350'),
      },
    ],
    topics: ['Career'],
  },
  {
    kind: 'post',
    editions: [
      {
        title: 'Trabalhar no exterior',
        date: '2020-12-23',
        language: 'Portuguese',
        link: threadReader('1341539043499237377'),
      },
    ],
    topics: ['Career'],
  },
]
