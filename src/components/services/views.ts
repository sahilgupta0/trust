import type { ComponentType } from "react";
import type { PublicRouteKey } from "@/config/navigation";
import type { donationPages } from "@/content/donations";
import type { visitPages } from "@/content/visit";
import type { worshipPages } from "@/content/worship";
import { DonationHome } from "./donations";
import { FrequentlyAskedQuestions } from "./faqs";
import { PilgrimGuide, TravelGuide } from "./visit";
import { DarshanTimings, PujaDirectory, WorshipHome } from "./worship";

type ServiceRouteKey =
  | keyof typeof worshipPages
  | keyof typeof donationPages
  | keyof typeof visitPages
  | "faqs";

const serviceViews = {
  worship: WorshipHome,
  timings: DarshanTimings,
  pujas: PujaDirectory,
  donations: DonationHome,
  visit: PilgrimGuide,
  travel: TravelGuide,
  faqs: FrequentlyAskedQuestions,
} satisfies Record<ServiceRouteKey, ComponentType>;

export const publicServiceViews: Partial<
  Record<PublicRouteKey, ComponentType>
> = serviceViews;
