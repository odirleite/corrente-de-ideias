// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Defina PUBLIC_SITE_URL (ex.: https://seu-dominio.com) no deploy para
// canonical/OG/RSS absolutos. Sem isso, essas metas são omitidas.
const siteUrl = process.env.PUBLIC_SITE_URL ?? 'https://corrente-de-ideias.odirleite82.workers.dev';

// https://astro.build/config
export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: [tailwind()],
});
