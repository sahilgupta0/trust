import { donationPages } from "./donations";
import { faqSummary } from "./faqs";
import type { PageContent } from "./page-content";
import { visitPages } from "./visit";
import { worshipPages } from "./worship";
import {
  routes,
  type InstitutionalRouteKey,
  type PublicRouteKey,
  type PublicationRouteKey,
} from "@/config/navigation";

type DirectoryRouteKey = Exclude<
  PublicRouteKey,
  InstitutionalRouteKey | PublicationRouteKey
>;

export const pages: Record<DirectoryRouteKey, PageContent> = {
  ...worshipPages,
  ...donationPages,
  ...visitPages,
  faqs: { summary: faqSummary },
};

export const pageEntries = (Object.keys(pages) as DirectoryRouteKey[]).map(
  (key) => ({
    key,
    ...routes[key],
    content: pages[key],
  }),
);

export function findPage(segments: string[]) {
  return pageEntries.find(({ href }) => href === `/${segments.join("/")}`);
}
