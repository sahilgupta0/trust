import { HomeHero } from "@/components/home/hero";
import {
  AboutTrustSection,
  DailyWorship,
  QuickActions,
  WelcomeSection,
} from "@/components/home/introduction";
import {
  BlessingsAndEnquiries,
  Contributions,
  HomeLocation,
  PujaAndSeva,
} from "@/components/home/services";
import {
  HomeGallery,
  LatestNews,
  NoticeStrip,
  UpcomingEvents,
} from "@/components/home/updates";
import { PageContainer } from "@/components/layout/page-layout";
import { getHomeUpdates } from "@/content/home-updates";
import styles from "@/components/home/home.module.css";

// Evaluate publication dates and expiry in Bodaganj when each request is served.
export const dynamic = "force-dynamic";

export default function HomePage() {
  const { notices, events, announcements } = getHomeUpdates(new Date());
  return (
    <>
      <HomeHero />
      <NoticeStrip notices={notices} />
      <QuickActions />
      <WelcomeSection />
      <DailyWorship />
      <AboutTrustSection />
      <div className={styles.eventsBand}>
        <PageContainer className={`${styles.content} ${styles.sectionPair}`}>
          <UpcomingEvents events={events} />
          <PujaAndSeva />
        </PageContainer>
      </div>
      <Contributions />
      <PageContainer className={`${styles.content} ${styles.sectionPair}`}>
        <LatestNews announcements={announcements} />
        <HomeGallery />
      </PageContainer>
      <BlessingsAndEnquiries />
      <HomeLocation />
    </>
  );
}
