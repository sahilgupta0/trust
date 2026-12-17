import type { Metadata } from "next";
import { metadataForRoute } from "@/config/seo";

export { MediaHome as default } from "@/components/editorial/media-listings";

export const metadata: Metadata = metadataForRoute("media");
