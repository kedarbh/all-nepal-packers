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
    // Position in lists, and the group the city is shown under
    order: z.number(),
    region: z.enum(["Kathmandu Valley", "Other cities"]),
    description: z.string().max(160),
    introduction: z.string(),
    // Behind the hero and on the city's card
    bgImage: image(),
    // Extra picture inside the text
    photo: z.object({ src: image(), alt: z.string() }).optional(),
    // Name of the customer in src/data/reviews.ts to quote on the page
    review: z.string(),
    areas: z.array(z.string()),
    localHighlights: z.array(z.object({ title: z.string(), description: z.string() })),
    // File names from src/content/services and src/content/location
    services: z.array(z.object({ id: z.string(), text: z.string() })),
    routes: z.array(z.object({ to: z.string(), text: z.string() })),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
    related: z.array(z.object({ title: z.string(), href: z.string() })),
  }),
});

const serviceCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/services' }),
  schema: ({ image }) => z.object({
    title: z.string().min(5).max(70),
    // Title for search results, when it should differ from the page heading
    seoTitle: z.string().max(65).optional(),
    icon: z.string().optional().default("star"),
    description: z.string(),
    summary: z.string(),
    // Position in lists, and the heading shown on the service's own page
    order: z.number(),
    heading: z.string(),
    // Name of the customer in src/data/reviews.ts to quote on the page
    review: z.string(),
    includes: z.array(z.object({ title: z.string(), text: z.string() })),
    steps: z.array(z.object({ title: z.string(), text: z.string() })),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
    related: z.array(z.object({ title: z.string(), href: z.string() })),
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