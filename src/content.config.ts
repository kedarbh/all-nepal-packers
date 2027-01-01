import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    publishedDate: z
      .string()
      .or(z.date())
      .transform((val) => new Date(val)),
    description: z.string(),
    author: z.string(),
    tags: z.array(z.string()),
    coverImage: image().optional(),
  }),
});

const locationCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/location' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    location: z.string(),
    description: z.string(),
    introduction: z.string().optional(),
    bgImage: image().optional(),
    bgColor: z.string().optional(),
    tags: z.array(z.string()),
    localHighlights: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).optional(),
  }),
});

const serviceCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/services' }),
  schema: ({ image }) => z.object({
    title: z.string().min(5).max(70),
    icon: z.string().optional().default("star"),
    description: z.string(),
    summary: z.string(),
    coverImage: z.object({
      src: image(),
      alt: z.string(),
    })
  }),
});

export const collections = {
  'blog': blogCollection,
  'location': locationCollection,
  'services': serviceCollection,
};