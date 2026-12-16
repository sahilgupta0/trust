import { publicEditorialRecords, type TempleEvent } from "./media";
import { templeClock } from "./publication";

export const eventStatuses = {
  upcoming: "Upcoming",
  ongoing: "Ongoing",
  completed: "Completed",
  postponed: "Postponed",
  cancelled: "Cancelled",
} as const;

export function eventStatus(
  event: TempleEvent,
  local: ReturnType<typeof templeClock>,
): keyof typeof eventStatuses {
  if (event.state !== "scheduled") return event.state;
  const { startsOn, startsAt, endsOn = startsOn, endsAt } = event;
  if (
    startsOn > local.day ||
    (startsOn === local.day && startsAt && local.time < startsAt)
  )
    return "upcoming";
  if (
    endsOn < local.day ||
    (endsOn === local.day && endsAt && local.time >= endsAt)
  )
    return "completed";
  return "ongoing";
}

export function eventIndex(items: readonly TempleEvent[], now: Date) {
  const local = templeClock(now);
  const sorted = publicEditorialRecords(items, local.day)
    .sort(
      (first, second) =>
        first.startsOn.localeCompare(second.startsOn) ||
        (first.startsAt ?? "").localeCompare(second.startsAt ?? ""),
    )
    .map((item) => ({ item, status: eventStatus(item, local) }));

  return {
    upcoming: sorted.filter(
      ({ status }) => status === "upcoming" || status === "ongoing",
    ),
    past: sorted.filter(({ status }) => status === "completed").reverse(),
    changed: sorted
      .filter(({ status }) => status === "postponed" || status === "cancelled")
      .reverse(),
  };
}

export type ListingParams = Record<string, string | string[] | undefined>;

export function queryValue(value: ListingParams[string]): string {
  return typeof value === "string" ? value : "";
}

export function categoryFilter<T extends Record<string, string>>(
  categories: T,
  value: ListingParams[string],
): keyof T | undefined {
  const key = queryValue(value);
  return Object.hasOwn(categories, key) ? (key as keyof T) : undefined;
}

export function queryHref(
  path: string,
  values: Record<string, string | number | undefined>,
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

