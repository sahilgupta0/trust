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
      "Photographs of Maa Bhramari Devi Temple at Bodaganj and nearby places in Jalpaiguri.",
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

export type GalleryItem = DatedPublication & {
  id: string;
  image: keyof typeof assets;
  caption?: string;
  category:
    | "darshan"
    | "temple"
    | "festivals"
    | "ceremonies"
    | "trust"
    | "community"
    | "history"
    | "nearby";
};

const galleryLaunch = {
  status: "published",
  publishedOn: "2026-12-16",
} as const;

export const galleryItems: readonly GalleryItem[] = [
  {
    ...galleryLaunch,
    id: "devi-shrine",
    image: "bhramariDeviShrine",
    category: "darshan",
  },
  {
    ...galleryLaunch,
    id: "temple-roof",
    image: "templeRoofAndBanyan",
    category: "temple",
  },
  {
    ...galleryLaunch,
    id: "entrance-sign",
    image: "bodaganjEntranceSign",
    category: "temple",
  },
  {
    ...galleryLaunch,
    id: "joined-banyan",
    image: "bodaganjBanyan",
    category: "temple",
  },
  {
    ...galleryLaunch,
    id: "garlanded-figures",
    image: "garlandedFigures",
    category: "temple",
  },
  {
    ...galleryLaunch,
    id: "vermilion-shrine",
    image: "vermilionShrine",
    category: "darshan",
  },
  {
    ...galleryLaunch,
    id: "banyan-and-shrine-archive",
    image: "bodaganjBanyanArchive",
    category: "temple",
  },
  {
    ...galleryLaunch,
    id: "jalpesh-entrance",
    image: "jalpeshTempleEntrance",
    category: "nearby",
  },
  {
    ...galleryLaunch,
    id: "teesta-river",
    image: "gajoldobaTeesta",
    category: "nearby",
  },
  {
    ...galleryLaunch,
    id: "barrage-approach",
    image: "gajoldobaBarrageApproach",
    category: "nearby",
  },
];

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
