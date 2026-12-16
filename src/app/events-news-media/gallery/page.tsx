import type { Metadata } from "next";
import { routes } from "@/config/navigation";
import { mediaPages } from "@/content/media";

export { GalleryPage as default } from "@/components/editorial/gallery";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: routes.gallery.label,
  description: mediaPages.gallery.summary,
};
