import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects
 * One Markdown file per project in src/content/projects/.
 * The frontmatter drives the homepage card; the body becomes the case study.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      summary: z.string().max(180, 'Keep the card summary to one or two short sentences.'),
      role: z.string(),
      year: z.string(),
      disciplines: z.array(z.string()).min(1).max(4),
      cover: image(),
      coverAlt: z.string(),
      /** feature = full width with metrics · half = side by side · wide = full width, mirrored */
      layout: z.enum(['feature', 'half', 'wide']).default('half'),
      /** Self-initiated or speculative work is labelled as such on the card */
      concept: z.boolean().default(false),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(4)
        .optional(),
      order: z.number(),
      /** Hide from the site without deleting the file */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
