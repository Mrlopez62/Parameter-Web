// @ts-check
import { existsSync, readFileSync } from "node:fs";

import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

/**
 * Sitemap `lastmod` for guides, from their frontmatter dates. Other pages have no
 * reliable edit date, and search engines ignore dates they can't trust.
 * @param {string} url
 */
function guideLastmod(url) {
  const slug = new URL(url).pathname.match(/^\/guides\/([^/]+)\/$/)?.[1];
  const file = new URL(`./src/content/guides/${slug}.md`, import.meta.url);
  if (!slug || !existsSync(file)) return undefined;
  const source = readFileSync(file, "utf8");
  const date = source.match(/^updated: *(\S+)/m)?.[1] ?? source.match(/^published: *(\S+)/m)?.[1];
  return date && new Date(date).toISOString();
}

// https://astro.build/config
export default defineConfig({
  site: "https://parameter.digital",
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/404/") && !page.endsWith("/stats/"),
      serialize: (item) => ({ ...item, lastmod: guideLastmod(item.url) }),
    }),
  ],
});
