// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Defina PUBLIC_SITE_URL (ex.: https://seu-dominio.com) no deploy para
// canonical/OG/RSS absolutos. Sem isso, essas metas são omitidas.
// Domínio oficial desde a migração de 12/2026: correntedeideias.com.br
// (o endereço workers.dev continua no ar, mas o canonical aponta para cá).
const siteUrl = process.env.PUBLIC_SITE_URL ?? 'https://correntedeideias.com.br';

// https://astro.build/config
export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: [tailwind()],
});
