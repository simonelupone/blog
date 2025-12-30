// Import the glob loader
import { glob } from "astro/loaders";
// Import utilities from `astro:content`
import { defineCollection } from "astro:content";
// Import Zod
import { z } from "astro/zod";
// Define a `loader` and `schema` for each collection
const blog = defineCollection({
    loader: glob({ pattern: '**/[^_]*.md', base: "./src/blog" }),
    schema: ({image}) => z.object({
      title: z.string(),
      date: z.date(),
      image: z.object({
        url: image().optional(),
        alt: z.string().optional()
      }).optional(),
      categories: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
    })
});
// Export a single `collections` object to register your collection(s)
export const collections = { blog };