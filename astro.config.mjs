// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const siteUrl = env.PUBLIC_SITE_URL || process.env.URL || 'https://riviera-dental-studio-demo.netlify.app';
const utility = ['/thank-you/', '/es/gracias/', '/booking-confirmed/', '/es/cita-confirmada/'];

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !utility.some((u) => page.endsWith(u)),
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-MX' } },
    }),
  ],
  image: { responsiveStyles: false },
});
