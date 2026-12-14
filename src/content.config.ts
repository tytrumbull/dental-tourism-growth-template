import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog articles. One Markdown file per article per language:
 *   src/content/blog/en/<slug>.md   →  /blog/<slug>/
 *   src/content/blog/es/<slug>.md   →  /es/blog/<slug>/
 * `translationKey` pairs the English and Spanish versions for the language
 * switcher and hreflang. Only `status: published` articles are built, so
 * Baby Love Growth drafts never go live without approval.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(170),
      lang: z.enum(['en', 'es']),
      translationKey: z.string(),
      slug: z.string().optional(),
      status: z.enum(['draft', 'in-review', 'published']).default('draft'),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      category: z.string(),
      author: z.string(),
      clinicalReviewer: z.string().optional(),
      reviewedAt: z.coerce.date().optional(),
      featuredImage: image().optional(),
      featuredImageUrl: z.url().optional(),
      featuredImageAlt: z.string().optional(),
      relatedTreatments: z
        .array(z.enum(['dental-implants', 'all-on-4', 'all-on-6', 'porcelain-veneers', 'dental-crowns', 'full-mouth-restoration']))
        .default([]),
      demo: z.boolean().default(false),
      source: z.enum(['manual', 'babylovegrowth']).default('manual'),
    }),
});

export const collections = { blog };
