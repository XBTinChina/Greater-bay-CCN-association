// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';


// The GitHub Pages deploy workflow sets ASTRO_SITE and ASTRO_BASE from
// actions/configure-pages, so renaming the repository or moving it to an
// organisation (where the base becomes "/") needs no code change here.
// The defaults below match the repository's current location.
const site = process.env.ASTRO_SITE ?? 'https://xbtinchina.github.io';
const base = process.env.ASTRO_BASE ?? '/Greater-bay-CCN-association';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  redirects: {
    // Astro writes this destination directly into the static redirect page.
    '/events/2026-12-11-soft-policies-in-machines-and-brains/':
      `${base.replace(/\/$/, '')}/events/2026-12-18-soft-policies-in-machines-and-brains/`,
  },
  build: {
    format: 'directory',
  },
  integrations: [
    // Build-time only; no runtime dependency. Posters and the redirect stub
    // are left out of the sitemap.
    sitemap({
      filter: (page) => !/\/poster\/$/.test(page) && !/\/tutorials\/$/.test(page),
    }),
  ],
});
