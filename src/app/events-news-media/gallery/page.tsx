import type { Metadata } from "next";
import { metadataForRoute } from "@/config/seo";

export { GalleryPage as default } from "@/components/editorial/gallery";

export const metadata: Metadata = metadataForRoute("gallery");
