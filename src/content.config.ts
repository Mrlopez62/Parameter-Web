import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { tradeSlugs } from "./data/trades";

// Practical guides at /guides/<slug>/. Each answers one question a small-business
// owner might search for. Write from experience; don't cite numbers we can't source.
const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    /** Shorter <title> for search results, when the headline is over about 48 characters. */
    seoTitle: z.string().max(48).optional(),
    /** Meta description and the summary on /guides/. Aim for 120–160 characters. */
    description: z.string().max(170),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Trade landing page to point readers to at the end, e.g. "roofing". */
    trade: z.enum(tradeSlugs).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
