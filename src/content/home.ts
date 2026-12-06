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
  worshipAdvisory:
    "On festival days, check with the Trust for any changes to worship arrangements.",
  timingLink: "View Full Timings",
  eventHeading: "Festivals and Upcoming Events",
  sevaHeading: "Puja and Seva",
  sevaSummary:
    "Contact the Trust for current puja and seva arrangements and to ask how you can take part.",
  donationHeading: "Contribute to the Service of Maa Bhramari Devi",
  donationSummary:
    "Voluntary contributions may support Trust-approved religious activities, pilgrim facilities and other initiatives. Contact the Trust for current donation purposes.",
  donationStatus: "Online donations are currently unavailable.",
  donationPurposesLink: "View Donation Purposes",
  galleryLink: "View Gallery",
  blessingsHeading: "Seek the Blessings of Maa",
  blessingsSummary:
    "Devotees come to Bodaganj for darshan of Maa Bhramari Devi. For questions about a visit or worship arrangements, please write to the Trust.",
  visitHeading: "Location and Contact",
  visitSummary:
    "Use the registered address to find Bodaganj and contact the Trust to confirm visitor arrangements before you travel.",
} as const;

export const homeShortcuts = [
  { route: "timings" },
  { route: "worship", label: "Puja & Seva" },
  { route: "donate", label: "Donate" },
  { route: "visit" },
  { route: "events", label: "Upcoming Events" },
  { route: "contact" },
] as const satisfies readonly { route: RouteKey; label?: string }[];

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
