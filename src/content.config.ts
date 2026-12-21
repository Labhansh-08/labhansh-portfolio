import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '*.md' }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		technologies: z.array(z.string()).min(1),
		repository: z.string().url(),
		featured: z.boolean().default(false),
		order: z.number().int().default(0),
		thumbnail: z
			.object({
				src: z.string().min(1),
				alt: z.string().min(1),
			})
			.optional(),
	}),
});

export const collections = { projects };
