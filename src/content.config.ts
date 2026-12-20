import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    stack: z.array(z.string()).default([]),
  }),
});

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    topic: z.enum(['machine-learning', 'math', 'deep-learning', 'llm']).optional(),
    order: z.number().optional(),
  }),
});

export const collections = { projects, articles };