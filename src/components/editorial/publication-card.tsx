import { TempleImage } from "@/components/media/temple-image";
import { TextLink } from "@/components/ui/links";
import { approvedImage, assets } from "@/config/assets";
import { readableDate, type CalendarDate } from "@/content/publication";
import styles from "./editorial.module.css";

export function PublicationDate({
  start,
  end,
}: {
  start: CalendarDate;
  end?: CalendarDate;
}) {
  return (
    <span className={styles.date}>
      <time dateTime={start}>{readableDate(start)}</time>
      {end && end !== start && (
        <>
          {" "}
          to <time dateTime={end}>{readableDate(end)}</time>
        </>
      )}
    </span>
  );
}

type PublicationCardProps = {
  item: { title: string; summary: string; image?: keyof typeof assets };
  start: CalendarDate;
  end?: CalendarDate;
  href: string;
  action: "Event Details" | "Read More";
  context?: string;
};

export function PublicationCard({
  item,
  start,
  end,
  href,
  action,
  context,
}: PublicationCardProps) {
  const image = item.image && approvedImage(assets[item.image]);
  return (
    <article className={styles.card}>
      {image && (
        <div className={styles.cardPhoto}>
          <TempleImage
            asset={image}
            sizes="(min-width: 48rem) 15rem, 90vw"
            ratio={4 / 3}
          />
        </div>
      )}
      <div className={styles.cardBody}>
        <div className={styles.meta}>
          <PublicationDate start={start} end={end} />
          {context && <span>{context}</span>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <TextLink href={href} aria-label={`${action}: ${item.title}`}>
          {action}
        </TextLink>
      </div>
    </article>
  );
}
