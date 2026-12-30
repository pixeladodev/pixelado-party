import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { defaultVersion, versions } from './src/versions.mjs';

const here = dirname(fileURLToPath(import.meta.url));

// The pages of each guide version, in sidebar order. A version lists only the pages it has: 0.2.x adds the cover
// art page and drops the eight-player page until it is decided for that release.
const pages = {
  '0.1.2': {
    start: [
      ['Install and update', 'Instalar y actualizar', 'install'],
      ['Host or join a Party', 'Crear o unirse a una Party', 'party'],
      ['Choose a game', 'Elegir un juego', 'games'],
    ],
    playing: [
      ['Nintendo DS', 'Nintendo DS', 'nds'],
      ['Game Boy Advance', 'Game Boy Advance', 'gba'],
      ['The in-game menu', 'El menú del juego', 'menu'],
      ['Parties of up to 8', 'Parties de hasta 8', 'eight-players'],
    ],
    app: [
      ['Your profile', 'Tu perfil', 'profile'],
      ['Direct Link', 'Direct Link', 'direct-link'],
      ['Problems and FAQ', 'Problemas y preguntas', 'troubleshooting'],
    ],
  },
  '0.2.x': {
    start: [
      ["What's new in 0.2.0", 'Novedades de la 0.2.0', 'whats-new'],
      ['Install and update', 'Instalar y actualizar', 'install'],
      ['Host or join a Party', 'Crear o unirse a una Party', 'party'],
      ['Choose a game', 'Elegir un juego', 'games'],
    ],
    playing: [
      ['Nintendo DS', 'Nintendo DS', 'nds'],
      ['Game Boy Advance', 'Game Boy Advance', 'gba'],
      ['The in-game menu', 'El menú del juego', 'menu'],
      ['Play online', 'Jugar por internet', 'online'],
    ],
    app: [
      ['Your profile', 'Tu perfil', 'profile'],
      ['Box art', 'Carátulas', 'covers'],
      ['Direct Link', 'Direct Link', 'direct-link'],
      ['Problems and FAQ', 'Problemas y preguntas', 'troubleshooting'],
    ],
  },
};

const slugFor = (version, page) => (version === defaultVersion ? page : `${version}/${page}`);
const item = (version, [label, es, slug]) => ({
  label,
  translations: { es },
  slug: slugFor(version, `guide/${slug}`),
});

const group = (label, es, items) => ({ label, translations: { es }, items });

// One top-level group per version. The route middleware keeps only the group of the page being read.
const sidebarFor = (version) => {
  const p = pages[version];
  return {
    label: version,
    items: [
      { label: 'Guide', translations: { es: 'Guía' }, slug: slugFor(version, 'guide') },
      group('Get started', 'Primeros pasos', p.start.map((page) => item(version, page))),
      group('Playing together', 'Jugar juntos', p.playing.map((page) => item(version, page))),
      group('The app', 'La app', p.app.map((page) => item(version, page))),
    ],
  };
};

// The current line lives unversioned in src/content/docs/guide/ (see src/versions.mjs); old links that name the
// previous release redirect to its canonical versioned URLs. Astro needs every destination page, so the redirects
// are listed from the current guide's files.
const guidePageNames = (lang) => {
  const dir = join(here, 'src/content/docs', lang, 'guide');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
    .map((name) => (name === 'index' ? '' : `/${name}`))
    .filter(Boolean);
};

const legacyGuideRedirects = () => {
  const redirects = {};
  for (const lang of ['', 'es']) {
    const prefix = lang === '' ? '' : `/${lang}`;
    redirects[`${prefix}/0.2.0/guide`] = `${prefix}/0.2.x/guide/`;
    for (const page of guidePageNames(lang)) {
      redirects[`${prefix}/0.2.0/guide${page}`] = `${prefix}/0.2.x/guide${page}/`;
    }
  }
  return redirects;
};

const redirects = {
  '/0.2.0/': '/0.2.x/',
  '/es/0.2.0/': '/es/0.2.x/',
  ...legacyGuideRedirects(),
};

export default defineConfig({
  site: 'https://party.pixelado.dev',
  output: 'static',
  redirects,
  integrations: [
    starlight({
      title: 'Pixelado Party',
      description: 'Play together on your handhelds: local wireless multiplayer, DS Download Play and your library, in one app.',
      logo: {
        src: './public/assets/brand/icon.png',
        alt: 'Pixelado Party',
      },
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español', lang: 'es' },
      },
      customCss: [
        './src/styles/fonts.css',
        './src/styles/brand-name.css',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],
      components: {
        Head: './src/components/StarlightHead.astro',
        Header: './src/components/StarlightHeader.astro',
        PageTitle: './src/components/StarlightPageTitle.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        Footer: './src/components/StarlightFooter.astro',
      },
      routeMiddleware: './src/route-middleware.mjs',
      sidebar: versions.map((v) => sidebarFor(v.id)),
      head: [
        {
          tag: 'link',
          attrs: { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        },
        {
          tag: 'link',
          attrs: { rel: 'icon', href: '/assets/brand/icon.png', type: 'image/png', sizes: '32x32' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://party.pixelado.dev/assets/brand/og.png' },
        },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Pixelado Party: the logo and four characters on a night-blue background',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ],
    }),
    sitemap(),
  ],
});
