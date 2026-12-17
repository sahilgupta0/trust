import { site } from "./site";

type ImagePath = `/images/${string}`;

export function publicAssetPath(src: ImagePath): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}

type PhotoAttribution = {
  source: string;
  sourceUrl: `https://${string}`;
  sourceHome?: `https://${string}`;
  license: string;
  licenseUrl: `https://${string}`;
};

export type ImageAsset = {
  alt: string;
  caption?: string;
  category: "branding" | "hero" | "editorial" | "gallery" | "decoration";
  copyright: string;
  attribution?: PhotoAttribution;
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

const commonsBy = {
  source: "Wikimedia Commons",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
} as const;

const commonsBySa = {
  source: "Wikimedia Commons",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const wikimapiaBySa = {
  source: "Wikimapia.org",
  sourceHome: "https://wikimapia.org/",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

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
  bhramariDeviShrine: {
    src: "/images/gallery/darshan/bhramari-devi-shrine.webp",
    alt: "Maa Bhramari Devi idol in red attire with garlands and offerings inside the Trishota Shakti Peeth shrine in Bodaganj, Jalpaiguri",
    caption: "Maa Bhramari Devi shrine at Bodaganj",
    category: "gallery",
    copyright: "Bhaskar Basak",
    status: "approved",
    width: 529,
    height: 800,
    attribution: {
      ...wikimapiaBySa,
      sourceUrl: "https://photos.wikimapia.org/p/00/03/11/87/64_full.jpg",
    },
  },
  templeRoofAndBanyan: {
    src: "/images/gallery/temple/temple-roof-and-banyan.webp",
    alt: "Red temple roof of Maa Bhramari Devi Shakti Peeth framed by banyan tree trunks and canopy in Bodaganj, Jalpaiguri",
    caption: "Temple roof beneath the banyan at Bodaganj",
    category: "gallery",
    copyright: "Bhaskar Basak",
    status: "approved",
    width: 529,
    height: 800,
    attribution: {
      ...wikimapiaBySa,
      sourceUrl: "https://photos.wikimapia.org/p/00/03/11/87/65_full.jpg",
    },
  },
  bodaganjEntranceSign: {
    src: "/images/gallery/temple/bodaganj-entrance-sign.webp",
    alt: "Trishota Bhramari Devi Shakti Peeth temple entrance sign in Bengali, Hindi and English at Bodaganj, Jalpaiguri",
    caption: "Entrance sign for the Trisrota Shakti Peeth at Bodaganj",
    category: "gallery",
    copyright: "Bhaskar Basak",
    status: "approved",
    width: 800,
    height: 529,
    attribution: {
      ...wikimapiaBySa,
      sourceUrl: "https://photos.wikimapia.org/p/00/03/11/87/63_full.jpg",
    },
  },
  bodaganjBanyan: {
    src: "/images/gallery/temple/joined-banyan-tree.webp",
    alt: "Sacred joined banyan tree trunks with exposed roots on the Maa Bhramari Devi Temple grounds in Bodaganj, Jalpaiguri",
    caption: "Joined banyan tree on the temple grounds (2025)",
    category: "gallery",
    copyright: "SayandeepDutta",
    status: "approved",
    width: 998,
    height: 1600,
    attribution: {
      ...commonsBy,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Jora_Banyan_tree_in_Bhramari_Devi_Temple.jpg",
    },
  },
  garlandedFigures: {
    src: "/images/gallery/temple/garlanded-figures.webp",
    alt: "Garlanded sculpted figures sheltered beneath a roof at Maa Bhramari Devi Shakti Peeth Temple in Bodaganj, Jalpaiguri",
    caption: "Garlanded figures on the temple grounds (2017)",
    category: "gallery",
    copyright: "SayandeepDutta",
    status: "approved",
    width: 1600,
    height: 1200,
    attribution: {
      ...commonsBy,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Maa_Bhramari_Temple.jpg",
    },
  },
  vermilionShrine: {
    src: "/images/gallery/darshan/vermilion-shrine.webp",
    alt: "Vermilion-covered shrine inside Trishota Bhramari Devi Shakti Peeth in Bodaganj, Jalpaiguri beside offering vessels",
    caption: "Vermilion-covered shrine at Bodaganj",
    category: "gallery",
    copyright: "Bhaskar Basak",
    status: "approved",
    width: 800,
    height: 529,
    attribution: {
      ...wikimapiaBySa,
      sourceUrl: "https://photos.wikimapia.org/p/00/03/11/87/67_full.jpg",
    },
  },
  bodaganjBanyanArchive: {
    src: "/images/gallery/temple/banyan-and-shrine-archive.webp",
    alt: "Archival view of joined trees arching above the Trishota Bhramari Devi shrine roof and flagpole at Bodaganj, Jalpaiguri",
    caption: "Archival view of the joined trees and shrine at Bodaganj",
    category: "gallery",
    copyright: "DEVAPRIYA7",
    status: "approved",
    width: 1200,
    height: 1600,
    attribution: {
      ...commonsBySa,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:CO-JOINED_UNIQUE_TREE.jpg",
    },
  },
  jalpeshTempleEntrance: {
    src: "/images/gallery/nearby/jalpesh-temple-entrance.webp",
    alt: "Jalpesh Shiva Temple white domed entrance gateway flanked by elephant sculptures in Maynaguri, Jalpaiguri",
    caption: "Jalpesh Shiva Temple entrance, Maynaguri",
    category: "gallery",
    copyright: "Tirtha.aec09",
    status: "approved",
    width: 1512,
    height: 1351,
    attribution: {
      ...commonsBySa,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Jalpesh_Temple_by_Tirtha.aec09.jpg",
    },
  },
  gajoldobaTeesta: {
    src: "/images/gallery/nearby/teesta-river-at-gajoldoba.webp",
    alt: "Teesta River flowing below Gajoldoba Barrage near Maa Bhramari Devi Temple in Jalpaiguri",
    caption: "Teesta River and barrage at Gajoldoba",
    category: "gallery",
    copyright: "Pinakpani",
    status: "approved",
    width: 1600,
    height: 900,
    attribution: {
      ...commonsBySa,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Gajoldoba_Barrage_on_Teesta_river_in_Gajoldoba_10.jpg",
    },
  },
  gajoldobaBarrageApproach: {
    src: "/images/gallery/nearby/gajoldoba-barrage-approach.webp",
    alt: "Road approach to Gajoldoba Barrage on the Teesta River near Bodaganj, Jalpaiguri",
    caption: "Road approach to Gajoldoba Barrage",
    category: "gallery",
    copyright: "Pinakpani",
    status: "approved",
    width: 1600,
    height: 900,
    attribution: {
      ...commonsBySa,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Gajoldoba_Barrage_on_Teesta_river_in_Gajoldoba_13.jpg",
    },
  },
} satisfies Record<string, ImageAsset>;

export type ApprovedImage = Extract<ImageAsset, { status: "approved" }>;

export function approvedImage(
  asset: ImageAsset | undefined,
): ApprovedImage | undefined {
  if (asset?.status === "approved") return asset;
}
