import { PhotoCredits } from "@/components/media/photo-credits";
import { TempleImage } from "@/components/media/temple-image";
import {
  ServiceNotice,
  ServiceSection,
} from "@/components/services/service-layout";
import { TextLink } from "@/components/ui/links";
import { routes } from "@/config/navigation";
import {
  eventHref,
  events,
  getPublishedGallery,
  mediaPages,
} from "@/content/media";
import { eventIndex, eventStatuses } from "@/content/media-index";
import { templeDate } from "@/content/publication";
import { EditorialFrame } from "./editorial-frame";
import { PublicationCard } from "./publication-card";
import styles from "./editorial.module.css";

type EventEntries = ReturnType<typeof eventIndex>["upcoming"];

function EventList({ records }: { records: EventEntries }) {
  return (
    <div className={styles.list}>
      {records.map(({ item, status }) => (
        <PublicationCard
          key={item.slug}
          item={item}
          start={item.startsOn}
          end={item.endsOn}
          context={eventStatuses[status]}
          href={eventHref(item.slug)}
          action="Event Details"
        />
      ))}
    </div>
  );
}

export function EventsPage() {
  const { upcoming, past, changed } = eventIndex(events, new Date());
  return (
    <EditorialFrame
      title={routes.events.label}
      currentHref={routes.events.href}
      summary={mediaPages.events.summary}
      ancestors={["media"]}
    >
      <ServiceSection
        id="upcoming-events"
        heading="Upcoming and Ongoing Events"
      >
        {upcoming.length ? (
          <EventList records={upcoming} />
        ) : (
          <ServiceNotice>
            <p>No upcoming events are published.</p>
          </ServiceNotice>
        )}
      </ServiceSection>
      {changed.length > 0 && (
        <ServiceSection
          id="event-changes"
          heading="Postponed and Cancelled Events"
        >
          <EventList records={changed} />
        </ServiceSection>
      )}
      <ServiceSection id="past-events" heading="Past Events">
        {past.length ? (
          <EventList records={past} />
        ) : (
          <p>No past events are published.</p>
        )}
      </ServiceSection>
    </EditorialFrame>
  );
}

export function MediaHome() {
  const now = new Date();
  const today = templeDate(now);
  const soon = eventIndex(events, now).upcoming.slice(0, 2);
  const photos = getPublishedGallery(today).slice(0, 3);

  return (
    <EditorialFrame
      title={routes.media.label}
      currentHref={routes.media.href}
      summary={mediaPages.media.summary}
    >
      <div className={styles.columns}>
        <ServiceSection
          id="media-events"
          heading="Upcoming Festivals and Events"
        >
          {soon.length ? (
            <EventList records={soon} />
          ) : (
            <p>{mediaPages.events.notice}</p>
          )}
          <TextLink href={routes.events.href}>{routes.events.label}</TextLink>
        </ServiceSection>
        <ServiceSection id="media-photos" heading="Recent Photographs">
          {photos.length ? (
            <ul className={styles.previewPhotos}>
              {photos.map(({ id, image }) => (
                <li key={id}>
                  <TempleImage
                    asset={image}
                    sizes="(min-width: 48rem) 14rem, 46vw"
                    ratio={4 / 3}
                    fit="contain"
                    showCaption
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p>{mediaPages.gallery.notice}</p>
          )}
          <TextLink href={routes.gallery.href}>{routes.gallery.label}</TextLink>
          <PhotoCredits photos={photos} />
        </ServiceSection>
      </div>
    </EditorialFrame>
  );
}
