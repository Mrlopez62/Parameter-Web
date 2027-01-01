import { site } from "../data/site";
import type { Trade } from "../data/trades";

/** Stable id for the business, so other structured data can point at it. */
export const organizationId = `${site.url}/#organization`;

/** Breadcrumb structured data. Home is added automatically. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: new URL(path, site.url).href,
    })),
  };
}

/** Service structured data for a trade landing page. */
export function serviceSchema(trade: Trade) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: trade.title,
    serviceType: "Lead follow-up automation",
    description: trade.description,
    url: new URL(`/${trade.slug}/`, site.url).href,
    areaServed: site.serviceArea,
    audience: { "@type": "BusinessAudience", audienceType: trade.audience },
    provider: { "@type": "ProfessionalService", "@id": organizationId, name: site.name, url: site.url },
  };
}
