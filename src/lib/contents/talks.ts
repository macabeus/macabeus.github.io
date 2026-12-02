import type { Talk } from '#lib/types.ts'

/** A snapshot on the Wayback Machine, for event pages that are gone or never had their own link */
const webArchive = (snapshot: string) => `https://web.archive.org/web/${snapshot}`

const talks: Talk[] = [
  {
    versions: [
      {
        title: 'Retro Game Decompilation (+ AI)',
        language: 'English',
        presentations: [
          {
            date: '2026-11-05',
            eventName: 'Heapcon 2026',
            eventLink: 'https://heapcon.io/2026/speakers/bruno-macabeus',
            slidesLinks: ['https://speakerdeck.com/macabeus/en-retro-game-decompilation-5c73590a-df31-4b75-ae8b-8392bd87769d'],
          },
          {
            date: '2026-09-24',
            eventName: 'BruCON 2026',
            eventLink: 'https://www.brucon.org/',
          },
          {
            date: '2025-12-04',
            eventName: 'Codeminer42',
            videoLinks: ['https://www.youtube.com/watch?v=sF_Yk0udbZw'],
          },
          {
            date: '2025-10-23',
            eventName: 'ØxOPOSEC',
            eventLink: 'https://kommunity.com/0xoposec/events/0x255044462D4E4553-8531dc65',
            slidesLinks: ['https://speakerdeck.com/macabeus/retro-game-decompilation-using-ai'],
          },
          {
            date: '2025-09-16',
            eventName: 'Leiria Tech Talk #6',
            eventLink: 'https://www.meetup.com/leiria-tech-talks/events/310954373',
            slidesLinks: ['https://speakerdeck.com/macabeus/retro-game-decompilation-using-ai-bf7c9242-e175-4a57-be8e-90529e0f0584'],
          },
        ],
      },
    ],
    topics: ['Reverse Engineering', 'AI'],
    tech: ['C'],
    subject: 'ai-decompilation',
  },
  {
    versions: [
      {
        title: 'The day I reverse engineered a furry Gameboy Advance game',
        language: 'English',
        presentations: [
          {
            date: '2021-08-14',
            eventName: 'DEFCON Furs 2021',
            eventLink: 'https://2021.dcfurs.com/',
            videoLinks: ['https://www.youtube.com/watch?v=RMM_5bq3Ct8'],
            slidesLinks: ['https://speakerdeck.com/macabeus/the-day-i-reverse-engineered-a-furry-gameboy-advance-game'],
          },
          {
            date: '2019-10-30',
            eventName: 'coding portugal #3',
            eventLink: 'https://www.meetup.com/coding-portugal/events/264314473',
            slidesLinks: ['https://speakerdeck.com/macabeus/the-day-i-reverse-engineered-a-gameboy-advance-game-coding-portugal-meetup'],
          },
          {
            date: '2019-09-14',
            eventName: 'BalCCon2k19',
            eventLink: webArchive('20230328123204/https://2k19.balccon.org/events/302.html'),
            videoLinks: ['https://www.youtube.com/watch?v=xh0V1jRVnQI'],
          },
          {
            date: '2019-08-17',
            eventName: 'The Conf 2019',
            eventLink: webArchive('20191020135415/https://2019.theconf.club/'),
            videoLinks: ['https://www.youtube.com/watch?v=X88pmwSltAY'],
          },
          {
            date: '2019-06-28',
            eventName: 'ReactSP #35',
            eventLink: webArchive('20250819084029/https://www.meetup.com/reactjs-sp/events/262437144/'),
            slidesLinks: ['https://speakerdeck.com/macabeus/the-day-i-reverse-engineered-a-gameboy-advance-game-reactsp-number-35'],
          },
        ],
      },
      {
        title: 'O dia que fiz engenharia reversa num jogo de Gameboy Advance',
        language: 'Portuguese',
        presentations: [
          {
            date: '2024-05-19',
            eventName: '19ª BSides SP',
            eventLink: 'https://securitybsides.com.br/2024/atividades/',
            videoLinks: ['https://www.youtube.com/watch?v=319mu5yq8NI'],
            slidesLinks: ['https://speakerdeck.com/macabeus/o-dia-que-fiz-engenharia-reversa-num-jogo-de-gameboy-advance'],
          },
          {
            date: '2022-10-22',
            eventName: 'H2HC 2022',
            eventLink: webArchive('20230530085444/http://www.h2hc.org.br/h2hc/en/palestrantes'),
            slidesLinks: ['https://speakerdeck.com/macabeus/o-dia-que-fiz-engenharia-reversa-num-jogo-de-gameboy-advance'],
          },
        ],
      },
    ],
    topics: ['Reverse Engineering'],
    tech: ['JavaScript'],
    subject: 'gba-reverse-engineering',
  },
  {
    versions: [
      {
        title: 'Fluent: A localization system for natural-sounding translations',
        language: 'English',
        presentations: [
          {
            date: '2025-04-08',
            eventName: 'Women Devs SG',
            eventLink: 'https://www.meetup.com/pt-BR/women-devs-sg/events/306858571/',
            slidesLinks: ['https://speakerdeck.com/macabeus/the-fluent-language-a-localization-system-for-natural-sounding-translations-9fd4fe61-823b-4d09-bc07-580e56eefbb5'],
          },
          {
            date: '2024-12-03',
            eventName: 'Frontend.OPO #6',
            eventLink: 'https://www.meetup.com/frontend-opo/events/304578079',
            slidesLinks: ['https://speakerdeck.com/macabeus/the-fluent-language-a-localization-system-for-natural-sounding-translations'],
          },
          {
            date: '2022-07-03',
            eventName: 'June requirelx',
            eventLink: 'https://www.meetup.com/pt-BR/require-lx/events/286374799',
            videoLinks: ['https://www.youtube.com/watch?v=kHHFcuQq70k&t=357s'],
            slidesLinks: ['https://speakerdeck.com/macabeus/fluent-a-localization-system-for-natural-sounding-translations'],
          },
        ],
      },
      {
        title: 'A linguagem Fluent - Sistema de localização para as traduções fluírem naturalmente',
        language: 'Portuguese',
        presentations: [
          {
            date: '2020-08-20',
            eventName: 'AngularSP #30',
            eventLink: 'https://www.meetup.com/pt-BR/AngularJS-Sao-Paulo/events/272391707/',
            videoLinks: ['https://www.youtube.com/watch?v=nJnAVUIyf5U'],
            slidesLinks: ['https://speakerdeck.com/macabeus/a-linguagem-fluent-sistema-de-localizacao-para-as-traducoes-fluirem-naturalmente'],
          },
        ],
      },
    ],
    topics: ['Localization'],
    tech: ['JavaScript'],
    subject: 'fluent',
  },
  {
    versions: [
      {
        title: 'Charadinhas de JS+HTML',
        language: 'Portuguese',
        presentations: [
          {
            date: '2024-10-25',
            eventName: 'NodeBR Santos',
            eventLink: 'https://guild.host/events/fcamara-nodebr-elastic-dmre5z/',
            videoLinks: ['https://www.youtube.com/live/HdoPos3O8Mg?t=2105s'],
            slidesLinks: ['https://speakerdeck.com/macabeus/charadinhas-de-javascript'],
          },
        ],
      },
      {
        title: 'JS+HTML Riddles',
        language: 'English',
        presentations: [
          {
            date: '2024-03-28',
            eventName: 'Frontend.OPO #2',
            eventLink: 'https://www.meetup.com/frontend-opo/events/298299967',
            videoLinks: ['https://www.youtube.com/watch?v=y3zMQM9P24I'],
            slidesLinks: ['https://speakerdeck.com/macabeus/js-plus-html-puzzles'],
          },
        ],
      },
    ],
    topics: ['Web'],
    tech: ['JavaScript'],
  },
  {
    versions: [
      {
        title: 'Demystifying compilers by writing your own',
        language: 'English',
        presentations: [
          {
            date: '2018-11-14',
            eventName: 'The Conf 2018',
            eventLink: 'https://2018.theconf.club/',
            videoLinks: ['https://www.youtube.com/watch?v=zMJYoYwOCd4'],
            slidesLinks: ['https://speakerdeck.com/macabeus/demystifying-compilers-by-writing-your-own'],
          },
        ],
      },
      {
        title: 'Aprendendo compiladores fazendo um',
        language: 'Portuguese',
        presentations: [
          {
            date: '2018-09-04',
            eventName: 'Pagar.me Talks (parte 2)',
            eventLink: 'https://www.youtube.com/c/PagarmeTalks',
            videoLinks: ['https://www.youtube.com/watch?v=q9T6Y2ZjE54'],
            slidesLinks: ['https://speakerdeck.com/macabeus/aprendendo-compiladores-fazendo-um-parte-2'],
          },
          {
            date: '2018-07-16',
            eventName: 'Pagar.me Talks (parte 1)',
            eventLink: 'https://www.youtube.com/c/PagarmeTalks',
            videoLinks: ['https://www.youtube.com/watch?v=t77ThZNCJGY'],
            slidesLinks: ['https://speakerdeck.com/macabeus/aprendendo-compiladores-fazendo-um-parte-1'],
          },
        ],
      },
    ],
    topics: ['Compilers & Languages'],
    tech: ['Elixir'],
    subject: 'compilers',
  },
  {
    versions: [
      {
        title: 'Arquitetura de Event Sourcing Usando Elixir',
        language: 'Portuguese',
        presentations: [
          {
            date: '2018-03-14',
            eventName: 'Nerdzão #37 - Back-End',
            eventLink: 'https://www.meetup.com/pt-BR/Nerdzao/events/248323275',
            videoLinks: ['https://www.youtube.com/watch?v=tixWGkkZbXE'],
            slidesLinks: ['https://speakerdeck.com/macabeus/event-sourcing-architecture-using-elixir'],
          },
          {
            date: '2018-04-07',
            eventName: 'Elug Meetups #13',
            eventLink: webArchive('20190509231440/https://www.meetup.com/elug_sp/events/248898962/'),
            slidesLinks: ['https://speakerdeck.com/macabeus/event-sourcing-architecture-using-elixir-old-version'],
          },
        ],
      },
    ],
    topics: ['Architecture'],
    tech: ['Elixir'],
  },
  {
    versions: [
      {
        title: 'Distributed internet',
        language: 'Portuguese',
        presentations: [
          {
            date: '2018-01-16',
            eventName: 'Let\'s talk Blockchain, ICOs & Crypto Mining!',
            slidesLinks: ['https://speakerdeck.com/macabeus/distributed-internet'],
          },
        ],
      },
    ],
    topics: ['Distributed Systems'],
  },
  {
    versions: [
      {
        title: 'GraphQL & iOS',
        language: 'Portuguese',
        presentations: [
          {
            date: '2017-11-23',
            eventName: '12º CocoaHeads Fortaleza',
            eventLink: webArchive('20190119180006/https://www.cocoaheads.com.br/agendas/detalhes/215'),
            videoLinks: ['https://youtu.be/oomQ-FXKA84'],
            slidesLinks: ['https://speakerdeck.com/macabeus/graphql-plus-ios'],
          },
        ],
      },
    ],
    topics: ['Mobile'],
    tech: ['GraphQL', 'Swift'],
  },
  {
    versions: [
      {
        title: 'Plug-in architecture pattern with Swift',
        language: 'Portuguese',
        presentations: [
          {
            date: '2017-05-26',
            eventName: '11º CocoaHeads Fortaleza',
            eventLink: webArchive('20181228163405/http://www.cocoaheads.com.br/agendas/detalhes/196'),
            slidesLinks: ['https://speakerdeck.com/macabeus/plug-in-architecture-pattern-with-swift'],
          },
        ],
      },
    ],
    topics: ['Architecture', 'Mobile'],
    tech: ['Swift'],
  },
  {
    versions: [
      {
        title: 'Expressão Regular',
        language: 'Portuguese',
        presentations: [
          {
            date: '2016-11-12',
            eventName: 'XIII Pylestras',
            eventLink: webArchive('20171003085209/http://pylestras.org/evento/xiii-pylestras/'),
            videoLinks: [
              'https://www.youtube.com/watch?v=rAHatB_Q3AA',
              'https://www.youtube.com/watch?v=DwAWojB-970',
            ],
            slidesLinks: ['http://slides.com/brunomacabeus/expressoes-regulares-12'],
          },
        ],
      },
    ],
    topics: ['Compilers & Languages'],
    tech: ['Python'],
  },
  {
    versions: [
      {
        title: 'Como quebrar captcha',
        language: 'Portuguese',
        presentations: [
          {
            date: '2016-06-04',
            eventName: 'XII Pylestras',
            eventLink: webArchive('20171003083025/http://pylestras.org/evento/xii-pylestras/'),
            slidesLinks: ['https://slides.com/brunomacabeus/quebrarcaptcha'],
          },
        ],
      },
    ],
    topics: ['Security'],
    tech: ['Python'],
  },
  {
    versions: [
      {
        title: 'Spyck: framework de coleta de dados',
        language: 'Portuguese',
        presentations: [
          {
            date: '2016-04-09',
            eventName: 'XI Pylestras',
            eventLink: webArchive('20171003080930/http://pylestras.org/evento/xi-pylestras/'),
            slidesLinks: ['https://slides.com/brunomacabeus/spyck-1'],
          },
        ],
      },
    ],
    topics: ['Tooling'],
    tech: ['Python'],
  },
]

export default talks
