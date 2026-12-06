import type { assets } from "@/config/assets";
import { site } from "@/config/site";
import type { PublicationStatus } from "./publication";

export const institution = {
  summary:
    "Learn about Maa Bhramari Devi’s sacred abode in Bodaganj and the registered Trust.",
  welcome: [
    "Maa Bhramari Devi is worshipped at the Peeth in Bodaganj, Jalpaiguri. Devotees know the shrine through the Shakti Peeth tradition, which connects places of Goddess worship with the story of Mata Sati.",
    "Trisrota is the name used in traditional accounts. At Bodaganj, worship and local observances keep that heritage part of community life.",
  ],
  peeth: {
    summary: `A place of darshan and devotion to Maa Bhramari Devi in ${site.locality}.`,
    deity:
      "Maa Bhramari Devi is the presiding deity of the Peeth. Devotees visit for darshan and prayer. In traditional lists of the Shakti Peeths, the Goddess worshipped at Trisrota is named Bhramari.",
    setting:
      "The shrine stands near the village of Bodaganj, in the rural landscape of northern West Bengal. Its regional setting is part of the local tradition that identifies the Peeth with Trisrota.",
    worship:
      "The observance reported at Magh Purnima in Bodaganj brought worship and a local fair together. Contact the Trust before travelling for current timings, puja arrangements and information about festival visits.",
  },
  trust: {
    summary: `The registered ${site.name} was established in ${site.established}.`,
    preview:
      "Find the Trust’s registration details and official point of contact.",
    purposePending:
      "The Trust’s mission, vision and objectives will be shared after approval.",
    governancePending:
      "Further information about the Trust’s responsibilities, activities and governance will be shared after approval.",
    documentsPending:
      "Approved registration documents will be listed here when available.",
  },
  trustees: {
    summary: `Trustee directory for ${site.name}.`,
    pending:
      "Trustee profiles will be shared after approval by the Trust. Please use the official contact details for Trust enquiries.",
  },
} as const;

export type TrustProfile = {
  mission?: string;
  vision?: string;
  objectives?: readonly string[];
  activities?: readonly string[];
  governance?: string;
  documents?: readonly { title: string; href: `/documents/${string}` }[];
};

// Add institutional statements and documents after Trust approval for publication.
export const trustProfile: TrustProfile = {};

type Trustee = {
  id: string;
  name: string;
  designation: string;
  bio?: string;
  responsibilities?: readonly string[];
  term?: string;
  image?: keyof typeof assets;
  order: number;
  status: PublicationStatus;
};

const trustees: readonly Trustee[] = [];

export function getTrustees() {
  return trustees
    .filter(({ status }) => status === "published")
    .sort((first, second) => first.order - second.order);
}
