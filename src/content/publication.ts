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
