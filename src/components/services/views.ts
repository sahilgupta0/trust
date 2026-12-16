import type { ComponentType } from "react";
import type { PublicRouteKey } from "@/config/navigation";
import type { donationPages } from "@/content/donations";
import type { visitPages } from "@/content/visit";
import type { worshipPages } from "@/content/worship";
import { DonationHome } from "./donations";
import { FrequentlyAskedQuestions } from "./faqs";
import { PilgrimGuide } from "./visit";
import { DarshanTimings, PujaDirectory } from "./worship";

type ServiceRouteKey =
  | keyof typeof worshipPages
  | keyof typeof donationPages
  | keyof typeof visitPages
  | "faqs";

const serviceViews = {
  timings: DarshanTimings,
  pujas: PujaDirectory,
  donations: DonationHome,
  visit: PilgrimGuide,
  faqs: FrequentlyAskedQuestions,
} satisfies Record<ServiceRouteKey, ComponentType>;

export const publicServiceViews: Partial<
  Record<PublicRouteKey, ComponentType>
> = serviceViews;
