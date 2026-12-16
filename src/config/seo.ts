import type { Metadata } from "next";
import { assets, publicAssetPath } from "./assets";
import { site } from "./site";

export const defaultMetadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.displayName}` },
  description: `Information for devotees and pilgrims from ${site.name} in ${site.locality}.`,
  icons: {
    icon: {
      url: publicAssetPath(assets.siteIcon.src),
      sizes: `${assets.siteIcon.width}x${assets.siteIcon.height}`,
      type: "image/png",
    },
  },
  robots: { index: false, follow: false },
};
