import { approvedImage, assets } from "@/config/assets";
import type { RouteKey } from "@/config/navigation";
import { site } from "@/config/site";
import type { CalendarDate, PublicationStatus } from "./publication";

export const homeContent = {
  heroSummary:
    "The sacred abode of Maa Bhramari Devi in " + site.locality + ".",
  exploreLabel: "Explore the Peeth",
  welcomeHeading: "Welcome to the Peeth",
  worshipHeading: "Darshan and Daily Worship",
  timingLink: "View Darshan Timings",
  eventHeading: "Festivals and Upcoming Events",
  donationHeading: "Contribute to the Service of Maa Bhramari Devi",
  donationSummary:
    "Voluntary contributions may support Trust-approved religious activities, pilgrim facilities and other initiatives. Contact the Trust for current donation purposes.",
  galleryLink: "View Temple Photo Gallery",
} as const;

const heroSlides: readonly {
  id: string;
  image: keyof typeof assets;
  heading: string;
  summary?: string;
  action?: RouteKey;
  status: PublicationStatus;
}[] = [];

export function getHeroSlides() {
  return heroSlides.flatMap((slide) => {
    const image = approvedImage(assets[slide.image]);
    return slide.status === "published" &&
      image &&
      (image.category === "hero" || image.category === "editorial")
      ? [{ ...slide, image }]
      : [];
  });
}

export type Notice = {
  id: string;
  title: string;
  publishedOn: CalendarDate;
  visibleFrom?: CalendarDate;
  visibleThrough?: CalendarDate;
  priority: "important" | "standard";
  status: PublicationStatus;
  route?: RouteKey;
};

export const notices: readonly Notice[] = [];
