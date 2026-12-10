import { defineCollection, z } from 'astro:content';

const artigosCollection = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		category: z.string(),
		readTime: z.string(),
		// Campos do redesenho (backup pré-redesign: e6fdb64)
		author: z.string().default('Odirlei'),
		tags: z.array(z.string()).optional(),
		cover: z.string().optional(),
		draft: z.boolean().default(false),
		takeaways: z.array(z.string()).optional(),
	}),
});

export const collections = {
	artigos: artigosCollection,
};
