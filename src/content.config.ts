import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const works = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/works" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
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

export const collections = { works };