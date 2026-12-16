import type { PublicRouteKey, RouteKey } from "@/config/navigation";

export type PageContent = {
  title?: string;
  summary?: string;
  notice?: string;
  related?: readonly RouteKey[];
};
export type PageDirectory = Partial<Record<PublicRouteKey, PageContent>>;
