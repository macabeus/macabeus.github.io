import type { Podcast } from '#lib/types.ts'

const youtube = (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`

const podcasts: Podcast[] = [
  {
    kind: 'host',
    title: 'GambiCast',
    link: 'https://www.youtube.com/playlist?list=PL5Vh5eXgFveu9VwVjTL-8ZHC7WTcqbjen',
    episodes: [
      {
        title: 'Lucas Montano / AI, empreendedorismo e outros assuntos',
        date: '2025-07-16',
        language: 'Portuguese',
        videoLink: youtube('3lb7V7YglH4'),
      },
      {
        title: 'Gustavo Pezzi / Retro games, educação, e outros assuntos',
        date: '2025-08-22',
        language: 'Portuguese',
        videoLink: youtube('5AOS7vZPee4'),
      },
      {
        title: 'Jecel & Vasco / ZX Spectrum, computação na década de 80, museu, e outros assuntos',
        date: '2025-09-12',
        language: 'Portuguese',
        videoLink: youtube('eyBYocIZmvQ'),
      },
      {
        title: 'Augusto Galego / Trabalho como CTO, investimentos, leetcode, e outros assuntos',
        date: '2025-09-27',
        language: 'Portuguese',
        videoLink: youtube('oQB-AX8WOac'),
      },
      {
        title: 'Ethan Roseman / Decompilation, retro games, reverse engineering, and more',
        date: '2025-12-08',
        language: 'English',
        videoLink: youtube('KhAxDbJeDQA'),
        subject: 'ai-decompilation',
      },
      {
        title: 'Willian Frantz / Anti-cheat, League of Legends, Valorant, Elixir, e outros assuntos',
        date: '2026-01-18',
        language: 'Portuguese',
        videoLink: youtube('W3PjOtxUtDQ'),
      },
      {
        title: 'Lucas Teske / Hardware hacking, tv box, malware de fábrica, e outros assuntos',
        date: '2026-03-05',
        language: 'Portuguese',
        videoLink: youtube('vcL5Y5SoHuY'),
      },
      {
        title: 'Ricardo Gomes / Botando fogo no PC, cheat no Ragnarok, IA, e outros assuntos',
        date: '2026-10-26',
        language: 'Portuguese',
        videoLink: youtube('Lmc8Z5KCGD4'),
      },
    ],
    topics: ['Community'],
    subject: 'gambiconf',
  },
  {
    kind: 'guest',
    show: 'TecInVerso (TecMundo)',
    episode: {
      title: 'Dá pra FAZER ISSO com código? Os projetos MAIS SURPREENDENTES da GambiConf',
      date: '2025-12-12',
      language: 'Portuguese',
      videoLink: youtube('sGTeW8NZ3l0'),
      audioLink: 'https://podcasts.apple.com/br/podcast/d%C3%A1-pra-fazer-isso-com-c%C3%B3digo-os-projetos-mais-surpreendentes/id1832574534?i=1000741068430',
    },
    topics: ['Community'],
    subject: 'gambiconf',
  },
]

export default podcasts
