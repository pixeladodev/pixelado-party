import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://party.pixelado.dev',
  output: 'static',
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
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/pixeladodev/pixelado-party' },
      ],
      customCss: [
        './src/styles/fonts.css',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],
      components: {
        ThemeSelect: './src/components/ThemeSelect.astro',
        Footer: './src/components/StarlightFooter.astro',
      },
      sidebar: [
        { label: 'Guide', translations: { es: 'Guía' }, slug: 'guide' },
        {
          label: 'Get started',
          translations: { es: 'Primeros pasos' },
          items: [
            { label: 'Install and update', translations: { es: 'Instalar y actualizar' }, slug: 'guide/install' },
            { label: 'Host or join a Party', translations: { es: 'Crear o unirse a una Party' }, slug: 'guide/party' },
            { label: 'Choose a game', translations: { es: 'Elegir un juego' }, slug: 'guide/games' },
          ],
        },
        {
          label: 'Playing together',
          translations: { es: 'Jugar juntos' },
          items: [
            { label: 'Nintendo DS', translations: { es: 'Nintendo DS' }, slug: 'guide/nds' },
            { label: 'Game Boy Advance', translations: { es: 'Game Boy Advance' }, slug: 'guide/gba' },
            { label: 'The in-game menu', translations: { es: 'El menú del juego' }, slug: 'guide/menu' },
            { label: 'Parties of up to 8', translations: { es: 'Parties de hasta 8' }, slug: 'guide/eight-players' },
          ],
        },
        {
          label: 'The app',
          translations: { es: 'La app' },
          items: [
            { label: 'Your profile', translations: { es: 'Tu perfil' }, slug: 'guide/profile' },
            { label: 'Direct Link', translations: { es: 'Direct Link' }, slug: 'guide/direct-link' },
            { label: 'Problems and FAQ', translations: { es: 'Problemas y preguntas' }, slug: 'guide/troubleshooting' },
          ],
        },
      ],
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
