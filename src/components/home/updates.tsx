import { Megaphone } from "lucide-react";
import Link from "next/link";
import { PageContainer, SectionHeading } from "@/components/layout/page-layout";
import { PhotoCredits } from "@/components/media/photo-credits";
import { TempleImage } from "@/components/media/temple-image";
import { TextLink } from "@/components/ui/links";
import { DecorativeDivider } from "@/components/ui/ornament";
import {
  PublicationCard,
  PublicationDate,
} from "@/components/editorial/publication-card";
import { routes } from "@/config/navigation";
import { homeContent, type Notice } from "@/content/home";
import { eventHref, getHomeGallery, type TempleEvent } from "@/content/media";
import styles from "./home.module.css";

export function NoticeStrip({ notices }: { notices: readonly Notice[] }) {
  if (notices.length === 0) return null;
  return (
    <section className={styles.noticeBand} aria-labelledby="important-notices">
      <PageContainer className={styles.noticeInner}>
        <SectionHeading id="important-notices">
          <Megaphone size={19} aria-hidden="true" /> Important Notices
        </SectionHeading>
        <ul>
          {notices.map(({ id, title, publishedOn, route, priority }) => (
            <li key={id} data-priority={priority}>
              {route ? (
                <Link href={routes[route].href}>{title}</Link>
              ) : (
                <span>{title}</span>
              )}
              <PublicationDate start={publishedOn} />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}

export function HomeMedia({ events }: { events: readonly TempleEvent[] }) {
  const photos = getHomeGallery();
  if (!events.length && !photos.length) return null;

  return (
    <div className={styles.eventsBand}>
      <PageContainer className={`${styles.content} ${styles.sectionPair}`}>
        {events.length > 0 && (
          <section className={styles.prose} aria-labelledby="home-events">
            <DecorativeDivider />
            <SectionHeading id="home-events">
              {homeContent.eventHeading}
            </SectionHeading>
            <div className={styles.mediaList}>
              {events.map((event) => (
                <PublicationCard
                  key={event.slug}
                  href={eventHref(event.slug)}
                  item={event}
                  start={event.startsOn}
                  end={event.endsOn}
                  action="Event Details"
                />
              ))}
            </div>
            <TextLink href={routes.events.href}>{routes.events.label}</TextLink>
          </section>
        )}
        {photos.length > 0 && (
          <section className={styles.prose} aria-labelledby="home-gallery">
            <DecorativeDivider />
            <SectionHeading id="home-gallery">
              {routes.gallery.label}
            </SectionHeading>
            <ul className={styles.gallery}>
              {photos.map(({ id, image }) => (
                <li key={id}>
                  <TempleImage
                    asset={image}
                    sizes={
                      events.length ? "(min-width: 48rem) 23vw, 45vw" : "45vw"
                    }
                    ratio={4 / 3}
                    fit="contain"
                    showCaption
                  />
                </li>
              ))}
            </ul>
            <TextLink href={routes.gallery.href}>
              {homeContent.galleryLink}
            </TextLink>
            <PhotoCredits photos={photos} />
          </section>
        )}
      </PageContainer>
    </div>
  );
}
