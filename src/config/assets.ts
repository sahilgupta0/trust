import { site } from "./site";

type ImagePath = `/images/${string}`;

export type ImageAsset = {
  alt: string;
  caption?: string;
  category: "branding" | "hero" | "editorial" | "gallery" | "decoration";
  copyright: string;
  focalPoint?: string;
} & (
  | { status: "approved"; src: ImagePath; width: number; height: number }
  | {
      status: "missing" | "pending";
      src: ImagePath | null;
      width?: number;
      height?: number;
    }
);

export const assets = {
  logo: {
    src: null,
    alt: "",
    category: "branding",
    copyright: site.name,
    status: "missing",
  },
  registrationBanner: {
    src: null,
    alt: "Trust registration and address banner",
    category: "branding",
    copyright: site.name,
    status: "missing",
  },
  temple: {
    src: null,
    alt: "Maa Bhramari Devi Temple in Bodaganj",
    category: "editorial",
    copyright: site.name,
    status: "missing",
  },
  deity: {
    src: null,
    alt: "Maa Bhramari Devi",
    category: "editorial",
    copyright: site.name,
    status: "missing",
  },
  historicalTemple: {
    src: null,
    alt: "Historical view of Maa Bhramari Devi Temple",
    category: "editorial",
    copyright: site.name,
    status: "missing",
  },
  siteIcon: {
    src: "/images/decorations/site-icon.png",
    alt: "",
    category: "decoration",
    copyright: "Original site ornament",
    status: "approved",
    width: 64,
    height: 64,
  },
} satisfies Record<string, ImageAsset>;

export type ApprovedImage = Extract<ImageAsset, { status: "approved" }>;

export function approvedImage(
  asset: ImageAsset | undefined,
): ApprovedImage | undefined {
  if (asset?.status === "approved") return asset;
}
