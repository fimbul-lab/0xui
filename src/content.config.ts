import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { cmsLoader } from "@/lib/cms-loader";

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Posts come from the Fimbul CMS, fetched at build time (src/lib/cms-loader.ts).
  blog: defineCollection({
    loader: cmsLoader(),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      /** Minutes, as the CMS counts them. */
      readTime: z.number(),
      author: z
        .object({
          name: z.string(),
          avatar: z.string().nullable(),
          job_title: z.string().nullable(),
        })
        .optional(),
    }),
  }),
};
