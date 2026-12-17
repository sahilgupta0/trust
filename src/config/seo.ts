import type { Metadata } from "next";
import { assets, publicAssetPath } from "./assets";
import { routes, type PublicRouteKey } from "./navigation";
import { site } from "./site";

const defaultImage = assets.bodaganjEntranceSign;
const defaultImageUrl = `${site.url}${publicAssetPath(defaultImage.src)}`;

export const defaultTitle = `${site.name} | Bodaganj, Jalpaiguri`;
export const defaultDescription = `Official website of ${site.name} in ${site.locality}. Find temple darshan timings, daily puja and seva, Bhakt Niwas guidance, temple history, and directions.`;

export const siteKeywords = [
  "Trishota",
  "Bhramari Devi",
  "Shakti Peeth",
  site.name,
  "Trisrota Shakti Peeth",
  "Maa Bhramari Devi Temple",
  "Bodaganj",
  "Jalpaiguri",
  "West Bengal",
  "Trust",
  "Darshan",
  "Puja",
  "Seva",
  "Bhakt Niwas",
  "Temple",
] as const;

export function canonicalUrl(path: string): string {
  if (!path || path === "/") return site.url;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  absoluteTitle?: string;
  ogType?: "website" | "article";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle,
  ogType = "website",
  image,
}: PageMetadataInput): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = absoluteTitle ?? `${title} | ${site.name}`;
  const ogImage = image ?? {
    url: defaultImageUrl,
    width: defaultImage.width,
    height: defaultImage.height,
    alt: defaultImage.alt,
  };

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords: keywords ? [...keywords] : [...siteKeywords],
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      locale: "en_IN",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export const defaultMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: defaultDescription,
  keywords: [...siteKeywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: defaultImageUrl,
        width: defaultImage.width,
        height: defaultImage.height,
        alt: defaultImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultImageUrl],
  },
  icons: {
    icon: {
      url: publicAssetPath(assets.siteIcon.src),
      sizes: `${assets.siteIcon.width}x${assets.siteIcon.height}`,
      type: "image/png",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

type RouteSeoConfig = {
  title: string;
  description: string;
  keywords: readonly string[];
};

export const routeSeo: Record<PublicRouteKey, RouteSeoConfig> = {
  history: {
    title: "History of the Peeth & Trisrota Tradition",
    description:
      "Explore the sacred history of Trishota (Trisrota) Shakti Peeth at Bodaganj, Jalpaiguri — Mata Sati’s left foot tradition, Maa Bhramari Devi, Bhairava Ishvara, and historical sources.",
    keywords: [
      "History of Trishota Shakti Peeth",
      "Trisrota Shakti Peeth",
      "Maa Bhramari Devi",
      "Mata Sati left foot",
      "Bhairava Ishvara",
      "Bodaganj Jalpaiguri",
      "Teesta River",
      "Magh Purnima Bodaganj",
    ],
  },
  about: {
    title: "About the Peeth & Registered Trust",
    description: `Learn about Maa Bhramari Devi Shakti Peeth in ${site.locality} and the registered ${site.name} (Reg. No. ${site.registrationNumber}).`,
    keywords: [
      site.name,
      "About Bhramari Devi Temple",
      "Trishota Shakti Peeth",
      "Bodaganj",
      "Jalpaiguri",
      "Trust registration",
    ],
  },
  peeth: {
    title: "About the Peeth – Maa Bhramari Devi Temple",
    description: `Sacred abode of presiding deity Maa Bhramari Devi at Trisrota Shakti Peeth in ${site.locality} — temple setting, daily worship, and regional traditions.`,
    keywords: [
      "About the Peeth",
      "Maa Bhramari Devi",
      "Trisrota Shakti Peeth",
      "Bodaganj temple",
      "Jalpaiguri West Bengal",
    ],
  },
  trust: {
    title: "About the Trust – Registration & Contact",
    description: `Official registration details (Reg. No. ${site.registrationNumber}, established ${site.established}), address, and contact details for ${site.name} in ${site.locality}.`,
    keywords: [
      site.name,
      site.registrationNumber,
      "Bhramari Devi Trust",
      "Bodaganj trust",
      "Jalpaiguri",
      "West Bengal",
    ],
  },
  trustees: {
    title: "Trustees Directory",
    description: `Official trustee directory and Trust governance enquiries for ${site.name}, Bodaganj, District Jalpaiguri, West Bengal.`,
    keywords: [
      "Trustees",
      site.name,
      "Bodaganj temple trustees",
      "Jalpaiguri trust board",
    ],
  },
  timings: {
    title: "Darshan Timings & Opening Hours",
    description:
      "Daily temple opening hours (10:00 AM to 6:00 PM IST) and festival-day darshan advisories for Maa Bhramari Devi Temple at Trishota Shakti Peeth, Bodaganj, Jalpaiguri.",
    keywords: [
      "Darshan timings",
      "Bhramari Devi Temple hours",
      "Bodaganj temple timing IST",
      "Jalpaiguri darshan schedule",
      "Trishota Shakti Peeth",
    ],
  },
  pujas: {
    title: "Pujas, Seva & Observances",
    description:
      "Daily puja, Tuesday and Saturday seva, Purnima and Amavasya prasad distribution, Navaratri worship, and Magh Purnima observances at Maa Bhramari Devi Temple, Bodaganj.",
    keywords: [
      "Bhramari Devi Puja",
      "Seva Bodaganj",
      "Tuesday Saturday puja",
      "Purnima Amavasya prasad",
      "Navaratri puja Jalpaiguri",
      "Magh Purnima",
    ],
  },
  donations: {
    title: "Donations & Voluntary Contributions",
    description: `Guidance on voluntary contributions to ${site.name} in ${site.locality}, current online donation status, and direct Trust contact for approved payment methods.`,
    keywords: [
      "Bhramari Devi Trust donations",
      "Voluntary contributions Bodaganj",
      site.name,
      "Jalpaiguri temple donation",
    ],
  },
  visit: {
    title: "Plan Your Visit – Directions, Bhakt Niwas & Pilgrim Guide",
    description:
      "Plan your visit to Maa Bhramari Devi Temple in Bodaganj, Jalpaiguri: Google Maps directions by road, rail (NJP, JPE, BLK) and air (IXB), Bhakt Niwas stay enquiry, and visitor guidelines.",
    keywords: [
      "Plan your visit Bhramari Devi Temple",
      "How to reach Bodaganj",
      "Bhakt Niwas Bodaganj",
      "Jalpaiguri pilgrim guide",
      "NJP to Bhramari Devi Temple",
      "Bagdogra to Bodaganj",
      "Jalpesh Shiva Temple",
    ],
  },
  media: {
    title: "Events, Festivals & Temple Media",
    description:
      "Temple festivals, upcoming events, and approved photographs of Maa Bhramari Devi Temple at Trishota Shakti Peeth in Bodaganj, Jalpaiguri.",
    keywords: [
      "Bhramari Devi Temple events",
      "Bodaganj temple media",
      "Trishota Shakti Peeth gallery",
      "Jalpaiguri",
    ],
  },
  events: {
    title: "Events & Festivals",
    description: `Festival dates, special observances, and pilgrim updates published by ${site.name} for Maa Bhramari Devi Temple, Bodaganj, Jalpaiguri.`,
    keywords: [
      "Bhramari Devi Temple festivals",
      "Bodaganj events",
      "Magh Purnima fair",
      "Navaratri Jalpaiguri",
    ],
  },
  gallery: {
    title: "Photos & Temple Gallery",
    description:
      "Photographs of Maa Bhramari Devi shrine, temple roof and sacred joined banyan tree at Bodaganj, plus nearby Jalpesh Shiva Temple and Gajoldoba Teesta Barrage.",
    keywords: [
      "Bhramari Devi Temple photos",
      "Bodaganj shrine gallery",
      "Trisrota Shakti Peeth images",
      "Jalpesh Temple",
      "Gajoldoba Teesta",
    ],
  },
  faqs: {
    title: "Frequently Asked Questions (FAQs)",
    description: `Answers to common pilgrim questions about Maa Bhramari Devi Temple opening hours, directions, puja and prasad, Bhakt Niwas, donations, and ${site.name}.`,
    keywords: [
      "Bhramari Devi Temple FAQs",
      "Bodaganj temple opening hours",
      "Bhakt Niwas availability",
      "How to reach Bhramari Devi Temple",
      site.name,
    ],
  },
};

export function metadataForRoute(key: PublicRouteKey): Metadata {
  const { title, description, keywords } = routeSeo[key];
  return createPageMetadata({
    title,
    description,
    path: routes[key].href,
    keywords,
  });
}
