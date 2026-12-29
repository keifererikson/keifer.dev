import { defineCollection, z } from 'astro:content';

export const collections = {
	projects: defineCollection({
		type: 'content',
		schema: z.object({
			title: z.string(),
			description: z.string(),
			publishDate: z.coerce.date(),
			/** Position in project lists, lowest first. The home page shows the first four. */
			order: z.number(),
			tags: z.array(z.string()),
			img: z.string(),
			img_alt: z.string().optional(),
			links: z
				.array(
					z.object({
						label: z.string(),
						href: z.string().url(),
						icon: z.enum(['github-logo']).optional(),
					})
				)
				.default([]),
		}),
	}),
};
