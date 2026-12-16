import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import type { ContentBlock } from "./blocks";
import {
  isPublicationSlug,
  newestFirst,
  publishedOn,
  templeDate,
  type CalendarDate,
  type ClockTime,
  type DatedPublication,
} from "./publication";
import type { PageDirectory } from "./page-content";

export const mediaPages = {
  media: {
    summary: "Temple festivals, events and approved photographs.",
  },
  events: {
    notice: "There are currently no published events.",
    summary: "Festival dates, visitor arrangements and updates from the Trust.",
  },
  gallery: {
    notice: "There are currently no published photographs.",
    summary:
      "Approved photographs of darshan, the temple and Trust activities.",
  },
} as const satisfies PageDirectory;

type EditorialRecord = DatedPublication & {
  slug: string;
  title: string;
  summary: string;
  image?: keyof typeof assets;
  body: readonly ContentBlock[];
};

export type TempleEvent = EditorialRecord & {
  startsOn: CalendarDate;
  endsOn?: CalendarDate;
  startsAt?: ClockTime;
  endsAt?: ClockTime;
  location?: string;
  programme?: readonly { time: ClockTime; activity: string }[];
  visitorInstructions?: readonly string[];
  photos?: readonly (keyof typeof assets)[];
  state: "scheduled" | "completed" | "postponed" | "cancelled";
};

export const events: readonly TempleEvent[] = [];

export function eventHref(slug: string) {
  return `${routes.events.href}/${slug}`;
}

export const galleryCategories = {
  darshan: "Maa Bhramari Devi Darshan",
  temple: "Temple Premises",
  festivals: "Festivals",
  ceremonies: "Religious Ceremonies",
  trust: "Trust Activities",
  community: "Community Service",
  history: "Historical Photographs",
} as const;

export type GalleryItem = DatedPublication & {
  id: string;
  image: keyof typeof assets;
  caption?: string;
  category: keyof typeof galleryCategories;
};

export const galleryItems: readonly GalleryItem[] = [];

export function getPublishedGallery(day: CalendarDate, items = galleryItems) {
  return publishedOn(items, day)
    .sort(newestFirst)
    .flatMap((item) => {
      const image = approvedImage(assets[item.image]);
      if (
        !image?.alt.trim() ||
        (image.category !== "gallery" && image.category !== "editorial")
      )
        return [];
      const caption = item.caption ?? image.caption ?? image.alt;
      if (!caption) return [];
      return [{ ...item, image: { ...image, caption } }];
    });
}

export type PublicPhotograph = ReturnType<typeof getPublishedGallery>[number];

export function getHomeGallery() {
  return getPublishedGallery(templeDate(new Date())).slice(0, 4);
}

export function publicEditorialRecords<T extends EditorialRecord>(
  items: readonly T[],
  day: CalendarDate,
): T[] {
  return publishedOn(items, day).filter(({ slug }) => isPublicationSlug(slug));
}
