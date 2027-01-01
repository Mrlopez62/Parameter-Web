import { describe, expect, it } from "vitest";
import { trades } from "../data/trades";
import { breadcrumbSchema, organizationId, serviceSchema } from "./schema";

describe("breadcrumbSchema", () => {
  it("starts at home and numbers each step with absolute URLs", () => {
    const { itemListElement } = breadcrumbSchema([{ name: "Guides", path: "/guides/" }]);
    expect(itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://parameter.digital/" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://parameter.digital/guides/" },
    ]);
  });
});

describe("serviceSchema", () => {
  it("describes the trade page and points at the business", () => {
    expect(serviceSchema(trades.hvac)).toMatchObject({
      "@type": "Service",
      url: "https://parameter.digital/hvac/",
      provider: { "@id": organizationId },
    });
  });
});
