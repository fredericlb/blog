import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		// Nom, sans extension, des fichiers .mp4, .jpg (affiche) et .vtt de public/media/
		video: z.string().optional(),
		width: z.number().optional(),
		height: z.number().optional(),
		subtitles: z.boolean().default(false),
		// Carrousel : fichiers .webp (image ou affiche) et .mp4 de public/media/stories/
		stories: z
			.array(
				z.object({
					file: z.string(),
					date: z.coerce.date(),
					width: z.number(),
					height: z.number(),
					video: z.boolean().default(false),
					alt: z.string().optional(),
				}),
			)
			.optional(),
	}),
});

export const collections = { blog };
