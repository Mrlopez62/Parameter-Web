// @ts-check
import { existsSync, readFileSync, writeFileSync } from "node:fs";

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

/**
 * The sitemap plugin dates the index by its newest page. Only guides have dates, so
 * that would say nothing changed when another page did. Must come after sitemap().
 * @type {import("astro").AstroIntegration}
 */
const undatedSitemapIndex = {
  name: "undated-sitemap-index",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const file = new URL("sitemap-index.xml", dir);
      writeFileSync(file, readFileSync(file, "utf8").replace(/<lastmod>[^<]*<\/lastmod>/g, ""));
    },
  },
};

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
    undatedSitemapIndex,
  ],
});
