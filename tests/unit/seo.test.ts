import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { routes, type PublicRouteKey } from "@/config/navigation";
import {
  canonicalUrl,
  defaultMetadata,
  metadataForRoute,
  routeSeo,
} from "@/config/seo";
import { site } from "@/config/site";
import { faqs } from "@/content/faqs";
import {
  breadcrumbSchema,
  faqPageSchema,
  globalGraphSchema,
  templeSchema,
} from "@/lib/schema";

describe("SEO metadata, sitemap, robots, manifest, and JSON-LD", () => {
  it("configures root metadata for indexing and canonical domain", () => {
    expect(defaultMetadata.metadataBase?.toString()).toBe(`${site.url}/`);
    expect(defaultMetadata.robots).toMatchObject({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    });
    const ogImages = defaultMetadata.openGraph?.images;
    expect(Array.isArray(ogImages)).toBe(true);
    const firstImage = Array.isArray(ogImages) ? ogImages[0] : undefined;
    expect(firstImage).toBeDefined();
    if (firstImage && typeof firstImage === "object" && "url" in firstImage) {
      const relative = String(firstImage.url).replace(site.url, "");
      expect(existsSync(join("public", relative))).toBe(true);
    }
  });

  it("provides unique metadata and self-referencing canonicals for every public route", () => {
    const keys = Object.keys(routeSeo) as PublicRouteKey[];
    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const key of keys) {
      const meta = metadataForRoute(key);
      const expectedCanonical = canonicalUrl(routes[key].href);
      expect(meta.alternates?.canonical).toBe(expectedCanonical);
      expect(meta.openGraph?.url).toBe(expectedCanonical);
      expect(typeof meta.title).toBe("string");
      expect(typeof meta.description).toBe("string");
      titles.add(String(meta.title));
      descriptions.add(String(meta.description));
    }

    expect(titles.size).toBe(keys.length);
    expect(descriptions.size).toBe(keys.length);
  });

  it("generates sitemap, robots, and web manifest for static export", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain(site.url);
    expect(urls).toContain(`${site.url}/history`);
    expect(urls).toContain(`${site.url}/plan-your-visit`);
    expect(urls).not.toContain(`${site.url}${routes.worship.href}`);
    expect(entries.find((entry) => entry.url === site.url)?.priority).toBe(1.0);

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe(`${site.url}/sitemap.xml`);
    expect(robotsConfig.rules).toEqual({ userAgent: "*", allow: "/" });

    const manifestConfig = manifest();
    expect(manifestConfig.name).toBe(site.name);
    expect(manifestConfig.short_name).toBe("Bhramari Devi Trust");
    expect(manifestConfig.start_url).toBe("/");
  });

  it("builds valid Schema.org JSON-LD payloads", () => {
    const globalGraph = globalGraphSchema();
    expect(globalGraph["@graph"]).toHaveLength(2);
    expect(templeSchema()["@type"]).toEqual(["HinduTemple", "PlaceOfWorship"]);
    expect(
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQs", path: "/faqs" },
      ]).itemListElement,
    ).toHaveLength(2);
    expect(faqPageSchema(faqs).mainEntity).toHaveLength(faqs.length);
  });
});
