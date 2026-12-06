import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

const coursesCollection = defineCollection({
  loader: glob({ base: './src/content/courses', pattern: '*.json' }),
  schema: z.object({
    date: z.iso.datetime(),
    description: z.string(),
    logo: z.string(),
    nickname: z.string(),
    title: z.string(),
    url: z.string(),
  }),
})

const postsCollection = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/index.mdx' }),
  schema: z.object({
    coverImage: z.string().optional(),
    date: z.iso.datetime(),
    description: z.string(),
    excerpt: z.string().optional().nullable(),
    relatedPostsSlugs: z.array(z.string()).optional(),
    relevantCourseNickname: z.string().optional(),
    subtitle: z.string().optional().nullable(),
    tags: z.array(z.string()).optional(),
    title: z.string(),
  }),
})

const snippetCollection = defineCollection({
  loader: glob({ base: './src/content/snippets', pattern: '*.mdx' }),
  schema: z.object({
    category: z.string(),
    description: z.string(),
    name: z.string(),
  }),
})

export const collections = {
  courses: coursesCollection,
  posts: postsCollection,
  snippets: snippetCollection,
}
