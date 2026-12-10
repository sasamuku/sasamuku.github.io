import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      published: z.date(),
      updated: z.date().optional(),
      draft: z.boolean().optional().default(false),
      description: z.string().optional().default(''),
      image: z
        .union([z.string().regex(/^(?:$|\/|https?:|data:)/), image()])
        .optional()
        .default(''),
      tags: z.array(z.string()).optional().default([]),
      category: z.string().optional().default(''),
      lang: z.string().optional().default(''),
    }),
})
export const collections = {
  posts: postsCollection,
  spec: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/spec' }),
  }),
}
