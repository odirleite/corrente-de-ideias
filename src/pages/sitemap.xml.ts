import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// Sitemap gerado no build, no mesmo padrão do rss.xml.ts:
// sem dependência nova, sempre em dia com a coleção de artigos.
// Páginas fixas entram aqui; artigos entram automaticamente
// (rascunhos com draft: true ficam de fora).
const paginasFixas = [
	'/',
	'/artigos/',
	'/calculadoras/',
	'/calculadoras/resistor/',
	'/calculadoras/led/',
	'/assinar/',
];

export async function GET(context: APIContext) {
	// Sem site configurado, as URLs do sitemap sairiam erradas:
	// falhe explicitamente em vez de publicar um sitemap com localhost.
	const base = (context.site?.href ?? process.env.PUBLIC_SITE_URL ?? '').replace(/\/$/, '');
	if (!base) {
		return new Response('Defina PUBLIC_SITE_URL (ex.: https://seu-dominio.com) para gerar o sitemap.', {
			status: 503,
			headers: { 'Content-Type': 'text/plain; charset=utf-8' },
		});
	}

	const artigos = (await getCollection('artigos', ({ data }) => !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const urlsFixas = paginasFixas.map((path) => ['  <url>', `    <loc>${base}${path}</loc>`, '  </url>'].join('\n'));

	const urlsArtigos = artigos.map((artigo) =>
		[
			'  <url>',
			`    <loc>${base}/artigos/${artigo.slug}/</loc>`,
			`    <lastmod>${artigo.data.pubDate.toISOString().slice(0, 10)}</lastmod>`,
			'  </url>',
		].join('\n'),
	);

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urlsFixas, ...urlsArtigos].join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
}
