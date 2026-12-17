import type { Metadata } from "next";
import { metadataForRoute } from "@/config/seo";

export { EventsPage as default } from "@/components/editorial/media-listings";

export const metadata: Metadata = metadataForRoute("events");
