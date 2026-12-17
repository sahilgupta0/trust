import type { ReactNode } from "react";
import { TempleImage } from "@/components/media/temple-image";
import { ServiceSection } from "@/components/services/service-layout";
import { approvedImage, assets } from "@/config/assets";
import type { RouteKey } from "@/config/navigation";
import { site } from "@/config/site";
import { eventHref, type TempleEvent } from "@/content/media";
import { eventStatus, eventStatuses } from "@/content/media-index";
import { templeClock } from "@/content/publication";
import { EditorialFrame } from "./editorial-frame";
import { PublicationDate } from "./publication-card";
import { RichContent } from "./rich-content";
import styles from "./editorial.module.css";

type EditorialItem = Pick<TempleEvent, "title" | "summary" | "image" | "body">;

function ArticleDetail({
  item,
  currentHref,
  ancestors,
  meta,
  children,
}: {
  item: EditorialItem;
  currentHref?: string;
  ancestors: readonly RouteKey[];
  meta?: ReactNode;
  children?: ReactNode;
}) {
  const image = item.image && approvedImage(assets[item.image]);
  return (
    <EditorialFrame
      title={item.title}
      currentHref={currentHref}
      summary={item.summary}
      ancestors={ancestors}
      reading
    >
      <article className={styles.detail}>
        {meta && <div className={styles.meta}>{meta}</div>}
        {image && (
          <TempleImage
            asset={image}
            sizes="(min-width: 48rem) 48rem, 95vw"
            ratio={16 / 9}
            showCaption
          />
        )}
        <RichContent blocks={item.body} />
        {children}
      </article>
    </EditorialFrame>
  );
}

export function EventDetail({ item, now }: { item: TempleEvent; now: Date }) {
  const local = templeClock(now);
  const status = eventStatus(item, local);
  const photos = (item.photos ?? []).flatMap((key) => {
    const image = approvedImage(assets[key]);
    return image ? [image] : [];
  });

  return (
    <ArticleDetail
      item={item}
      currentHref={eventHref(item.slug)}
      ancestors={["media", "events"]}
      meta={
        <>
          <span>{eventStatuses[status]}</span>
          <PublicationDate start={item.startsOn} end={item.endsOn} />
        </>
      }
    >
      {(item.location || item.startsAt || item.endsAt) && (
        <dl className={styles.factList}>
          {item.location && (
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
          )}
          {item.startsAt && (
            <div>
              <dt>Starts</dt>
              <dd>
                <time dateTime={item.startsAt}>{item.startsAt}</time> IST
              </dd>
            </div>
          )}
          {item.endsAt && (
            <div>
              <dt>Ends</dt>
              <dd>
                <time dateTime={item.endsAt}>{item.endsAt}</time> IST
              </dd>
            </div>
          )}
        </dl>
      )}
      {!!item.programme?.length && (
        <ServiceSection id="event-schedule" heading="Event Schedule">
          <p>Times are shown in India Standard Time ({site.timezone}).</p>
          <dl className={styles.factList}>
            {item.programme.map(({ time, activity }, index) => (
              <div key={index}>
                <dt>
                  <time dateTime={time}>{time}</time>
                </dt>
                <dd>{activity}</dd>
              </div>
            ))}
          </dl>
        </ServiceSection>
      )}
      {!!item.visitorInstructions?.length && (
        <ServiceSection id="event-visitors" heading="Visitor Information">
          <ul className={styles.bullets}>
            {item.visitorInstructions.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </ServiceSection>
      )}
      {photos.length > 0 && (
        <ServiceSection id="event-photos" heading="Event Photographs">
          <ul className={styles.previewPhotos}>
            {photos.map((image) => (
              <li key={image.src}>
                <TempleImage
                  asset={image}
                  sizes="(min-width: 48rem) 18rem, 50vw"
                  ratio={4 / 3}
                  showCaption
                />
              </li>
            ))}
          </ul>
        </ServiceSection>
      )}
    </ArticleDetail>
  );
}
