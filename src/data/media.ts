import type { Dict } from '../i18n';

type Slug = keyof Dict['work']['projects'];

export interface Project {
  slug: Slug;
  tags: string[];
  /** Put the file in public/images/work/ and set e.g. '/images/work/bosfeesten.webp'. */
  image?: string;
  /** Live site, opens in a new tab. */
  url?: string;
  /** De titel in regels zoals op het affiche in de hero (standaard: één woord per regel). */
  lines?: string[];
  /** Foto op het affiche in de hero, al in duotoon gedrukt (public/images/posters/). */
  photo: string;
  /** Eerdere versies van het project, oudste eerst (screenshots in public/images/versions/). */
  versions?: { image: string; date: string }[];
}

// Featured Work, in display order.
export const projects: Project[] = [
  {
    slug: 'tjoepbiljart',
    photo: '/images/posters/tjoepbiljart.webp',
    lines: ['Tjoep', 'biljart'],
    tags: ['TypeScript', 'Three.js', 'SCSS'],
    image: '/images/work/tjoepbiljart.webp',
    url: 'https://darkoboesmans.github.io/BumperPool/',
  },
  {
    slug: 'garderobe',
    photo: '/images/posters/garderobe.webp',
    lines: ['Garde', 'robe'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/work/garderobe.webp',
    url: 'https://darkoboesmans.github.io/garderobe/',
  },
  { slug: 'bosfeesten',
    photo: '/images/posters/bosfeesten.webp', lines: ['Bos', 'feesten'], tags: ['PHP', 'Bootstrap', 'AOS', 'CSS', 'HTML'], url: 'https://bosfeesten.chiropopov.be/' },
  { slug: 'chiro',
    photo: '/images/posters/chiro.webp', tags: ['PHP', 'Bootstrap', 'AOS', 'CSS', 'HTML'], url: 'https://chiropopov.be/' },
  { slug: 'portfolio',
    photo: '/images/posters/portfolio.webp', tags: ['Astro', 'TypeScript', 'SCSS', 'Bun'], url: 'https://github.com/DarkoBoesmans/DarkoBoesmans.github.io',
    // Screenshots van eerdere commits (git: 951d363, da1aba0, 07ca459, 7611467); de namen staan in i18n (work.versions).
    versions: [
      { image: '/images/versions/v1.webp', date: '2026-10-20' },
      { image: '/images/versions/v2.webp', date: '2026-10-21' },
      { image: '/images/versions/v3.webp', date: '2026-10-27' },
      { image: '/images/versions/v4.webp', date: '2026-10-29' },
    ] },
];

/** Put the file in public/images/ and set e.g. '/images/outdoors.webp'. */
export const aboutPhoto: string | undefined = undefined;
