import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per language: src/content/learning/<lang>/<slug>.md
const learning = defineCollection({
  loader: glob({ pattern: '{en,fr,zh}/*.md', base: './src/content/learning' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
  }),
});

export const collections = { learning };
