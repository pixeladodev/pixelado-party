# party.pixelado.dev

The public site of Pixelado Party: the landing page, the guide and the download. Astro with Starlight for the
guide; plain CSS with Pixelado's design tokens, no UI framework and no JavaScript needed to read it.

## Work on it

```sh
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

`npm run dev` and `npm run build` run `scripts/copy-assets.mjs` first: it copies the repository's `assets/` into
`public/assets/`, so there is one copy of every image in the repo. The copy is ignored by git.

## Where things are

| Path | What |
|---|---|
| `src/pages/index.astro`, `src/pages/es/index.astro` | the landing page, English and Spanish |
| `src/components/Home.astro` | all the landing sections (one markup, two languages) |
| `src/data/home.ts` | every landing string, in both languages |
| `src/content/docs/guide/`, `src/content/docs/es/guide/` | the current guide line (0.2.x), English and Spanish; the build copies it to the versioned `/0.2.x/...` and `/es/0.2.x/...` URLs |
| `src/content/docs/0.1.2/guide/`, `src/content/docs/es/0.1.2/guide/` | an old version's guide, kept at its own `/0.1.2/...` and `/es/0.1.2/...` URLs |
| `scripts/postbuild.mjs` | copies the current guide to its versioned URLs, points canonical/hreflang at them and keeps the sitemap canonical |
| `src/styles/tokens.css` | the palette, copied from `pixelado-ui` |
| `src/styles/fonts.css` | Pixelify Sans (OFL) through Fontsource, self-hosted at build time |
| `src/components/BetaHome.astro`, `src/data/beta-home.ts` | the 0.2.x landing; its captures resolve in single-screen and two-screen forms at build time, and the visitor's choice (`data-screens` on `<html>`, localStorage `pixelado-screens`, see `src/lib/screens.mjs`) is shared with the 0.2.x guide |

## Deploy

GitHub Pages, from `.github/workflows/site.yml` in the repository root: a push to `main` that touches `site/` or
`assets/`, or a manual run. `public/CNAME` holds `party.pixelado.dev`.
