import type { NextConfig } from "next";
import { routes } from "./src/config/navigation";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: `${routes.visit.href}/how-to-reach`,
        destination: `${routes.visit.href}#travel-options`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
