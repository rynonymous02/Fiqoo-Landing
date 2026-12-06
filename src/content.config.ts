import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const materi = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/materi' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['thaharah', 'ibadah', 'muamalah', 'akhlak']),
    categoryLabel: z.string(),
    summary: z.string(),
    order: z.number(),
    points: z.array(z.string()).default([]),
    reference: z.string().optional(),
  }),
});

export const collections = { materi };
