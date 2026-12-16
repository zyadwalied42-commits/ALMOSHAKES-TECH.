import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    category: z.enum(["ads", "teachers", "shops"]),
    cover: z.string(),
    tags: z.array(z.string()).default([]),
    liveUrl: z.string().url().optional(),
  }),
});

export const collections = { projects };
