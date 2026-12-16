import { describe, expect, it } from "vitest";
import type { Notice } from "@/content/home";
import { getHomeUpdates } from "@/content/home-updates";
import type { TempleEvent } from "@/content/media";
import { templeDate } from "@/content/publication";

const now = new Date("2026-12-04T18:30:00Z");
const notice: Notice = {
  id: "standard",
  title: "Test notice",
  publishedOn: "2026-12-04",
  priority: "standard",
  status: "published",
};
const event: TempleEvent = {
  slug: "published",
  title: "Test event",
  summary: "Test content",
  status: "published",
  publishedOn: "2026-12-04",
  body: [],
  state: "scheduled",
  startsOn: "2026-12-06",
};
const emptyFeeds = { notices: [], events: [] };

describe("homepage publication", () => {
  it("changes calendar date at midnight in Bodaganj", () => {
    expect(templeDate(new Date(now.getTime() - 1))).toBe("2026-12-04");
    expect(templeDate(now)).toBe("2026-12-05");
  });

  it("keeps current published notices and shows priority first", () => {
    const notices: Notice[] = [
      notice,
      { ...notice, id: "draft", status: "draft" },
      { ...notice, id: "expired", visibleThrough: "2026-12-04" },
      { ...notice, id: "scheduled-visibility", visibleFrom: "2026-12-06" },
      { ...notice, id: "scheduled-publication", publishedOn: "2026-12-06" },
      {
        ...notice,
        id: "priority",
        priority: "important",
        visibleThrough: "2026-12-05",
      },
      { ...notice, id: "newer", publishedOn: "2026-12-05" },
    ];

    expect(
      getHomeUpdates(now, { ...emptyFeeds, notices }).notices.map(
        ({ id }) => id,
      ),
    ).toEqual(["priority", "newer", "standard"]);
  });

  it("limits events to the next three public scheduled observances, including multi-day events still underway", () => {
    const events: TempleEvent[] = [
      { ...event, slug: "further", startsOn: "2026-12-09" },
      { ...event, slug: "tomorrow" },
      { ...event, slug: "later", startsOn: "2026-12-08" },
      {
        ...event,
        slug: "underway",
        startsOn: "2026-12-04",
        endsOn: "2026-12-05",
      },
      { ...event, slug: "past", startsOn: "2026-12-04" },
      { ...event, slug: "draft", status: "draft" },
      { ...event, slug: "not-yet-published", publishedOn: "2026-12-06" },
      { ...event, slug: "cancelled", state: "cancelled" },
      { ...event, slug: "postponed", state: "postponed" },
    ];

    expect(
      getHomeUpdates(now, { ...emptyFeeds, events }).events.map(
        ({ slug }) => slug,
      ),
    ).toEqual(["underway", "tomorrow", "later"]);
  });
});
