import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects
 * One Markdown (.md) or MDX (.mdx) file per project in src/content/projects/.
 * The frontmatter drives the homepage card; `caseStudy` (optional) drives the
 * case-study hero and "At a glance"; the body becomes the case study itself.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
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
      /**
       * Optional layered card visual: 1–3 clean screens (front first) that
       * spread apart on hover. Without it, the card shows `cover`.
       */
      screens: z
        .object({
          device: z.enum(['desktop', 'phone']),
          images: z.array(image()).min(1).max(3),
        })
        .optional(),
      /**
       * Homepage card: feature = full width with metrics · half = side by side · wide = full width, mirrored.
       * (Not called `layout`: in MDX that name is reserved for a page-template path.)
       */
      cardLayout: z.enum(['feature', 'half', 'wide']).default('half'),
      /** Self-initiated or speculative work is labelled as such on the card */
      concept: z.boolean().default(false),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .max(4)
        .optional(),
      order: z.number(),
      /** Hide from the site without deleting the file */
      draft: z.boolean().default(false),

      /** Case-study page details. Omit until the case study is written. */
      caseStudy: z
        .object({
          /** Shows a "Sample case study" label: for fictional/demo content only */
          sample: z.boolean().default(false),
          /** Outcome-first headline with a hard number, e.g. "Cut X by 38% for…" */
          headline: z.string(),
          /** Exactly the three sentences shown in "At a glance" */
          overview: z.string(),
          role: z.string(),
          team: z.string(),
          timeline: z.string(),
          platform: z.string(),
          /** Live product / store link. Omit for internal or NDA work and set `access` instead */
          liveUrl: z.string().url().optional(),
          liveLabel: z.string().default('View live product'),
          access: z.string().optional(),
          hero: image(),
          heroAlt: z.string(),
          heroCaption: z.string(),
          /** 3–4 impact metrics; keep measured and projected honest */
          metrics: z
            .array(
              z.object({
                value: z.string(),
                label: z.string(),
                status: z.enum(['measured', 'projected']),
              }),
            )
            .min(3)
            .max(4),
        })
        .optional(),
    }),
});

export const collections = { projects };
