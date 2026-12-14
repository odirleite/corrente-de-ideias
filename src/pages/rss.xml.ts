import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

const escapeXml = (value: string) =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

export async function GET(context: APIContext) {
	// Sem PUBLIC_SITE_URL/site configurado, os links do RSS sairiam errados:
	// falhe explicitamente em vez de publicar um feed com localhost.
	const base = (context.site?.href ?? process.env.PUBLIC_SITE_URL ?? '').replace(/\/$/, '');
	if (!base) {
		return new Response('Defina PUBLIC_SITE_URL (ex.: https://seu-dominio.com) para gerar o feed RSS.', {
			status: 503,
			headers: { 'Content-Type': 'text/plain; charset=utf-8' },
		});
	}

	const artigos = (await getCollection('artigos', ({ data }) => !data.draft)).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const items = artigos
		.map((artigo) => {
			const link = `${base}/artigos/${artigo.slug}/`;
			return [
				'    <item>',
				`      <title>${escapeXml(artigo.data.title)}</title>`,
				`      <link>${link}</link>`,
				`      <guid>${link}</guid>`,
				`      <pubDate>${artigo.data.pubDate.toUTCString()}</pubDate>`,
				`      <description>${escapeXml(artigo.data.description)}</description>`,
				`      <category>${escapeXml(artigo.data.category)}</category>`,
				'    </item>',
			].join('\n');
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/rss-style.xsl"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Corrente de Ideias</title>
    <description>Eletrônica de bancada e áudio sem achismo: guias de diagnóstico, amplificadores, pedais e calculadoras, de técnico para técnico.</description>
    <link>${base}/</link>
    <language>pt-BR</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
	});
}
