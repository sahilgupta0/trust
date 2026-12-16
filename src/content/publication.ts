import { site } from "@/config/site";

export type PublicationStatus = "draft" | "published";
export type CalendarDate = `${number}-${number}-${number}`;

const localDay = new Intl.DateTimeFormat("en-CA", {
  timeZone: site.timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const readableDay = new Intl.DateTimeFormat(site.locale, {
  timeZone: "UTC",
  dateStyle: "long",
});

export function templeDate(now: Date): CalendarDate {
  return localDay.format(now) as CalendarDate;
}

export function readableDate(day: CalendarDate): string {
  return readableDay.format(new Date(`${day}T00:00:00Z`));
}

export type ClockTime = `${number}:${number}`;

const localClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timezone,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function templeClock(now: Date) {
  return { day: templeDate(now), time: localClock.format(now) as ClockTime };
}

export type DatedPublication = {
  status: PublicationStatus;
  publishedOn: CalendarDate;
};

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isPublicationSlug(slug: string): boolean {
  return slugPattern.test(slug);
}

export function publishedOn<T extends DatedPublication>(
  records: readonly T[],
  day: CalendarDate,
): T[] {
  return records.filter(
    (item) => item.status === "published" && item.publishedOn <= day,
  );
}

export function newestFirst(
  first: DatedPublication,
  second: DatedPublication,
): number {
  return second.publishedOn.localeCompare(first.publishedOn);
}
