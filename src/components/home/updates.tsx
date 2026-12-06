import { Megaphone } from "lucide-react";
import Link from "next/link";
import { PageContainer, SectionHeading } from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { TextLink } from "@/components/ui/links";
import { DecorativeDivider } from "@/components/ui/ornament";
import { approvedImage, assets } from "@/config/assets";
import { routes } from "@/config/navigation";
import { homeContent, type Notice } from "@/content/home";
import {
  getHomeGallery,
  mediaPages,
  type Announcement,
  type TempleEvent,
} from "@/content/media";
import { readableDate, type CalendarDate } from "@/content/publication";
import styles from "./home.module.css";

type DateRangeProps = { start: CalendarDate; end?: CalendarDate };

function DateRange({ start, end }: DateRangeProps) {
  return (
    <span className={styles.date}>
      <time dateTime={start}>{readableDate(start)}</time>
      {end && end !== start && (
        <>
          {" "}
          – <time dateTime={end}>{readableDate(end)}</time>
        </>
      )}
    </span>
  );
}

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
              <DateRange start={publishedOn} />
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}

function MediaSummary({
  item,
  start,
  end,
  event = false,
}: {
  item: Announcement;
  start: CalendarDate;
  end?: CalendarDate;
  event?: boolean;
}) {
  const { image, title, summary, href } = item;
  const photo = image && approvedImage(assets[image]);
  return (
    <article className={styles.mediaSummary}>
      {photo && (
        <TempleImage
          asset={photo}
          sizes="(min-width: 48rem) 13rem, 80vw"
          ratio={4 / 3}
        />
      )}
      <div>
        <DateRange start={start} end={end} />
        <h3>{title}</h3>
        <p>{summary}</p>
        <TextLink
          href={href}
          aria-label={`${event ? "Event details" : "Read more"}: ${title}`}
        >
          {event ? "Event Details" : "Read More"}
        </TextLink>
      </div>
    </article>
  );
}

export function UpcomingEvents({ events }: { events: readonly TempleEvent[] }) {
  return (
    <section className={styles.prose} aria-labelledby="home-events">
      <DecorativeDivider />
      <SectionHeading id="home-events">
        {homeContent.eventHeading}
      </SectionHeading>
      {events.length > 0 ? (
        <div className={styles.mediaList}>
          {events.map((event) => (
            <MediaSummary
              key={event.id}
              item={event}
              start={event.startsOn}
              end={event.endsOn}
              event
            />
          ))}
        </div>
      ) : (
        <p>{mediaPages.events.notice}</p>
      )}
      <TextLink href={routes.events.href}>{routes.events.label}</TextLink>
    </section>
  );
}

export function LatestNews({
  announcements,
}: {
  announcements: readonly Announcement[];
}) {
  return (
    <section className={styles.prose} aria-labelledby="home-news">
      <DecorativeDivider />
      <SectionHeading id="home-news">{routes.news.label}</SectionHeading>
      {announcements.length > 0 ? (
        <div className={styles.mediaList}>
          {announcements.map((item) => (
            <MediaSummary key={item.id} item={item} start={item.publishedOn} />
          ))}
        </div>
      ) : (
        <p>{mediaPages.news.notice}</p>
      )}
      <TextLink href={routes.news.href}>View News and Announcements</TextLink>
    </section>
  );
}

export function HomeGallery() {
  const photos = getHomeGallery();
  return (
    <section className={styles.prose} aria-labelledby="home-gallery">
      <DecorativeDivider />
      <SectionHeading id="home-gallery">{routes.gallery.label}</SectionHeading>
      {photos.length > 0 ? (
        <ul className={styles.gallery}>
          {photos.map(({ id, image }) => (
            <li key={id}>
              <TempleImage
                asset={image}
                sizes="(min-width: 48rem) 23vw, 45vw"
                ratio={4 / 3}
                showCaption
              />
            </li>
          ))}
        </ul>
      ) : (
        <p>{mediaPages.gallery.notice}</p>
      )}
      <TextLink href={routes.gallery.href}>{homeContent.galleryLink}</TextLink>
    </section>
  );
}
