import { getCollection } from "astro:content";

/** Published guides, newest first. */
export async function getGuides() {
  const guides = await getCollection("guides", ({ data }) => !data.draft);
  return guides.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
