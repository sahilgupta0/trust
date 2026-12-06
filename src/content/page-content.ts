import type { PublicRouteKey, RouteKey } from "@/config/navigation";

export type PageContent = {
  summary?: string;
  notice?: string;
  details?: "contact" | "location";
  related?: readonly RouteKey[];
};
export type PageDirectory = Partial<Record<PublicRouteKey, PageContent>>;
