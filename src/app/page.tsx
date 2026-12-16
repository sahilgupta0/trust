import { HomeHero } from "@/components/home/hero";
import {
  AboutTrustSection,
  DailyWorship,
  WelcomeSection,
} from "@/components/home/introduction";
import { Contributions } from "@/components/home/services";
import { HomeMedia, NoticeStrip } from "@/components/home/updates";
import { getHomeUpdates } from "@/content/home-updates";

// Evaluate publication dates and expiry in Bodaganj when each request is served.
export const dynamic = "force-dynamic";

export default function HomePage() {
  const { notices, events } = getHomeUpdates(new Date());

  return (
    <>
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
