import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assets } from "@/config/assets";
import { features } from "@/config/features";
import {
  footerNavigation,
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
    const destinations = Object.entries(routes)
      .filter(([key]) => key !== "worship")
      .map(([, route]) => route);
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
      if (dedicated.has(href) || href === routes.worship.href) continue;
      expect(findPage(href.slice(1).split("/"))?.label).toBe(label);
    }
    expect(findPage(["history", "archive"])).toBeUndefined();
  });

  it("exposes eight navigation groups with direct History and Photos links", () => {
    expect(primaryNavigation).toHaveLength(8);
    const about = primaryNavigation.find(({ route }) => route === "about");
    expect(about?.children).toEqual(["peeth", "trust", "trustees"]);
    expect(routes.history.href).toBe("/history");
    expect(primaryNavigation.find(({ route }) => route === "gallery")).toEqual({
      route: "gallery",
    });

    const allLinks = [
      ...primaryNavigation.flatMap(({ route, children }) => [
        route,
        ...(children ?? []),
      ]),
      ...footerNavigation.flatMap(({ routes }) => [...routes]),
      ...utilityNavigation,
    ];

    const unlistedRoutes = Object.keys(routes).filter(
      (key) => !allLinks.some((route) => route === key),
    );
    expect(unlistedRoutes).toEqual(["media", "events"]);
  });

  it("uses the official email and the temple’s Maps listing", () => {
    expect(site.emailHref).toBe(`mailto:${site.email}`);
    const directions = new URL(site.mapSearchUrl);
    expect(directions.protocol).toBe("https:");
    expect(directions.searchParams.get("query")).toBe(site.mapLocation.name);
    expect(directions.searchParams.get("query_place_id")).toBe(
      site.mapLocation.placeId,
    );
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
