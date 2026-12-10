import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const works = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/works" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Keep optional translations beside each work; missing translations fall back to the Japanese description.
    description_en: z.string().optional(),
    description_zh: z.string().optional(),
    image: z.string().optional(),
    youtube_url: z.string().optional(),
    twitter_url: z.string().optional(),
    GitHub_url: z.string().optional(),
    year: z.string().optional(),
    date: z.string().optional(),
    genre:z.string().optional(),
    tools:z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    image: z.string().optional(),
  }),
});

export const collections = { works, blog };