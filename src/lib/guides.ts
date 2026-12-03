import { getCollection } from "astro:content";

/** Published guides, newest first. */
export async function getGuides() {
  const guides = await getCollection("guides", ({ data }) => !data.draft);
  // Ties (same publish date) fall back to title so the order never depends on file order.
  return guides.sort(
    (a, b) => b.data.published.getTime() - a.data.published.getTime() || a.data.title.localeCompare(b.data.title),
  );
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
