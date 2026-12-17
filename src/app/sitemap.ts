import type { MetadataRoute } from "next";
import { publicAssetPath } from "@/config/assets";
import { routes, type RouteKey } from "@/config/navigation";
import { canonicalUrl } from "@/config/seo";
import { site } from "@/config/site";
import {
  eventHref,
  events,
  getPublishedGallery,
  publicEditorialRecords,
} from "@/content/media";
import { templeDate } from "@/content/publication";

export const dynamic = "force-static";

const priorityRoutes: ReadonlySet<RouteKey> = new Set([
  "timings",
  "pujas",
  "visit",
]);

const weeklyRoutes: ReadonlySet<RouteKey> = new Set([
  "home",
  "timings",
  "pujas",
  "visit",
  "media",
  "events",
  "gallery",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const today = templeDate(lastModified);
  const galleryImages = getPublishedGallery(today).map(
    ({ image }) => `${site.url}${publicAssetPath(image.src)}`,
  );

  const staticEntries: MetadataRoute.Sitemap = (
    Object.keys(routes) as RouteKey[]
  )
    .filter((key) => key !== "worship")
    .map((key) => ({
      url: canonicalUrl(routes[key].href),
      lastModified,
      changeFrequency: weeklyRoutes.has(key) ? "weekly" : "monthly",
      priority: key === "home" ? 1.0 : priorityRoutes.has(key) ? 0.9 : 0.8,
      ...(key === "gallery" && galleryImages.length > 0
        ? { images: galleryImages }
        : {}),
    }));

  const eventEntries: MetadataRoute.Sitemap = publicEditorialRecords(
    events,
    today,
  ).map((event) => ({
    url: canonicalUrl(eventHref(event.slug)),
    lastModified: new Date(`${event.publishedOn}T00:00:00Z`),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...eventEntries];
}
