import { defineConfig } from 'astro/config';

// Local / Cloudflare default: the live domain.
// GitHub Pages injects SITE_URL and BASE_PATH from actions/configure-pages.
const site = (process.env.SITE_URL || 'https://www.lewandos.me').replace(/\/$/, '');
const baseUrl = process.env.BASE_URL;
const rawBase = baseUrl ? new URL(baseUrl).pathname : process.env.BASE_PATH || '/';
const base =
  rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;

export default defineConfig({
  site,
  base,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  build: { format: 'directory' },
});
