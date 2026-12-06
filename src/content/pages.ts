import { donationPages } from "./donations";
import { informationPages } from "./information";
import { mediaPages } from "./media";
import type { PageContent } from "./page-content";
import { visitPages } from "./visit";
import { worshipPages } from "./worship";
import {
  routes,
  type InstitutionalRouteKey,
  type PublicRouteKey,
} from "@/config/navigation";

type DirectoryRouteKey = Exclude<PublicRouteKey, InstitutionalRouteKey>;

export const pages: Record<DirectoryRouteKey, PageContent> = {
  ...worshipPages,
  ...donationPages,
  ...visitPages,
  ...mediaPages,
  ...informationPages,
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
