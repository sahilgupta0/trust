import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";
import {
  AboutTrustSection,
  DailyWorship,
  WelcomeSection,
} from "@/components/home/introduction";
import { Contributions } from "@/components/home/services";
import { HomeMedia, NoticeStrip } from "@/components/home/updates";
import { JsonLd } from "@/components/seo/json-ld";
import {
  createPageMetadata,
  defaultDescription,
  defaultTitle,
  siteKeywords,
} from "@/config/seo";
import { getHomeUpdates } from "@/content/home-updates";
import { templeSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: defaultTitle,
  absoluteTitle: defaultTitle,
  description: defaultDescription,
  path: "/",
  keywords: siteKeywords,
});

export default function HomePage() {
  const { notices, events } = getHomeUpdates(new Date());

  return (
    <>
      <JsonLd data={templeSchema()} />
      <HomeHero />
      <NoticeStrip notices={notices} />
      <WelcomeSection />
      <DailyWorship />
      <AboutTrustSection />
      <HomeMedia events={events} />
      <Contributions />
    </>
  );
}
