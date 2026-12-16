import type { Metadata } from "next";
import { routes } from "@/config/navigation";
import { mediaPages } from "@/content/media";

export { EventsPage as default } from "@/components/editorial/media-listings";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: routes.events.label,
  description: mediaPages.events.summary,
};
