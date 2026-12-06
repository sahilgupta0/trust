import { approvedImage, assets } from "@/config/assets";
import type { PublicContentHref } from "@/config/navigation";
import type { CalendarDate, PublicationStatus } from "./publication";
import type { PageDirectory } from "./page-content";

export const mediaPages = {
  media: {
    summary:
      "Find the Trust’s events, announcements and approved devotional media.",
  },
  events: { notice: "There are currently no published events." },
  news: { notice: "There are currently no published announcements." },
  gallery: { notice: "There are currently no published photographs." },
  downloads: {
    notice: "There are currently no published audio recordings or downloads.",
  },
} satisfies PageDirectory;

export type Announcement = {
  id: string;
  title: string;
  summary: string;
  publishedOn: CalendarDate;
  status: PublicationStatus;
  href: PublicContentHref;
  image?: keyof typeof assets;
};

export type TempleEvent = Announcement & {
  startsOn: CalendarDate;
  endsOn?: CalendarDate;
  state: "scheduled" | "postponed" | "cancelled";
};

export const events: readonly TempleEvent[] = [];
export const announcements: readonly Announcement[] = [];

export type GalleryItem = {
  id: string;
  image: keyof typeof assets;
  category:
    | "Darshan"
    | "Temple grounds"
    | "Festivals"
    | "Ceremonies"
    | "Community activities";
  status: PublicationStatus;
};

const galleryItems: readonly GalleryItem[] = [];

export function getHomeGallery() {
  return galleryItems
    .flatMap((item) => {
      const image = approvedImage(assets[item.image]);
      return item.status === "published" &&
        image &&
        (image.category === "gallery" || image.category === "editorial")
        ? [{ ...item, image }]
        : [];
    })
    .slice(0, 4);
}
