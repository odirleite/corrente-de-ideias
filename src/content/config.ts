import { defineCollection, z } from 'astro:content';

const artigosCollection = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		category: z.string(),
		readTime: z.string(),
	}),
});

export const collections = {
	artigos: artigosCollection,
};