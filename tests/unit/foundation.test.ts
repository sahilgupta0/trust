import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assets } from "@/config/assets";
import { features } from "@/config/features";
import {
  footerNavigation,
  footerPolicies,
  institutionalRoutes,
  primaryNavigation,
  publicationRoutes,
  routes,
  utilityNavigation,
} from "@/config/navigation";
import { site } from "@/config/site";
import { findPage, pageEntries } from "@/content/pages";

describe("public website configuration", () => {
  it("gives all configured destinations unique paths and an initial page", () => {
    const destinations = Object.values(routes);
    expect(new Set(destinations.map(({ href }) => href)).size).toBe(
      destinations.length,
    );
    expect(pageEntries).toHaveLength(
      destinations.length -
        1 -
        institutionalRoutes.length -
        publicationRoutes.length,
    );
    const dedicated = new Set<string>([
      routes.home.href,
      ...[...institutionalRoutes, ...publicationRoutes].map(
        (key) => routes[key].href,
      ),
    ]);
    for (const { href, label } of destinations) {
      if (dedicated.has(href)) continue;
      expect(findPage(href.slice(1).split("/"))?.label).toBe(label);
    }
    expect(findPage(["history", "archive"])).toBeUndefined();
  });

  it("exposes nine navigation groups and shares the canonical history route", () => {
    expect(primaryNavigation).toHaveLength(9);
    const about = primaryNavigation.find(({ route }) => route === "about");
    expect(about?.children).toContain("history");
    expect(routes.history.href).toBe("/history");

    const allLinks = [
      ...primaryNavigation.flatMap(({ route, children }) => [
        route,
        ...(children ?? []),
      ]),
      ...footerNavigation.flatMap(({ routes }) => [...routes]),
      ...footerPolicies,
      ...utilityNavigation,
    ];

    expect(new Set(allLinks)).toEqual(new Set(Object.keys(routes)));
  });

  it("derives email and directions from the registered details", () => {
    expect(site.emailHref).toBe(`mailto:${site.email}`);
    const directions = new URL(site.mapSearchUrl);
    expect(directions.protocol).toBe("https:");
    expect(directions.searchParams.get("query")).toBe(site.address);
  });

  it("keeps integrations disabled at the foundation stage", () => {
    expect(Object.values(features).every((flag) => flag === false)).toBe(true);
  });

  it("points approved images to local files with valid dimensions", () => {
    for (const asset of Object.values(assets)) {
      if (asset.status !== "approved") continue;
      expect(asset.src).toMatch(/^\/images\//);
      expect(asset.width).toBeGreaterThan(0);
      expect(asset.height).toBeGreaterThan(0);
      expect(existsSync(join("public", asset.src))).toBe(true);
    }
  });
});
