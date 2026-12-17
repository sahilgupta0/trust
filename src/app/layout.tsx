import type { ReactNode } from "react";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource-variable/noto-sans";
import "@fontsource-variable/noto-sans-devanagari";
import "@/styles/tokens.css";
import "@/styles/typography.css";
import "@/styles/globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { defaultMetadata } from "@/config/seo";
import { site } from "@/config/site";
import { globalGraphSchema } from "@/lib/schema";

export const metadata = defaultMetadata;

type RootLayoutProps = { children: ReactNode };

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang={site.locale}>
      <body>
        <JsonLd data={globalGraphSchema()} />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
