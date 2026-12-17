import type { MetadataRoute } from "next";
import { assets, publicAssetPath } from "@/config/assets";
import { defaultDescription } from "@/config/seo";
import { site } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#fff9ee",
    theme_color: "#790e25",
    lang: site.locale,
    icons: [
      {
        src: publicAssetPath(assets.siteIcon.src),
        sizes: `${assets.siteIcon.width}x${assets.siteIcon.height}`,
        type: "image/png",
      },
    ],
  };
}
