import { describe, expect, it } from "vitest";
import type { Notice } from "@/content/home";
import { getHomeUpdates } from "@/content/home-updates";
import type { Announcement, TempleEvent } from "@/content/media";
import { templeDate } from "@/content/publication";

const now = new Date("2026-12-04T18:30:00Z");
const notice: Notice = {
  id: "standard",
  title: "Test notice",
  publishedOn: "2026-12-04",
  priority: "standard",
  status: "published",
};
const announcement: Announcement = {
  slug: "published",
  title: "Test announcement",
  summary: "Test content",
  status: "published",
  publishedOn: "2026-12-04",
  category: "trust-news",
  body: [],
};
const event: TempleEvent = {
  ...announcement,
  state: "scheduled",
  startsOn: "2026-12-06",
};
const emptyFeeds = { notices: [], announcements: [], events: [] };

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

  it("returns the three latest announcements that are public on the current date", () => {
    const announcements: Announcement[] = [
      announcement,
      { ...announcement, slug: "oldest", publishedOn: "2026-12-01" },
      { ...announcement, slug: "older", publishedOn: "2026-12-02" },
      { ...announcement, slug: "today", publishedOn: "2026-12-05" },
      { ...announcement, slug: "draft", status: "draft" },
      { ...announcement, slug: "future", publishedOn: "2026-12-06" },
    ];

    expect(
      getHomeUpdates(now, { ...emptyFeeds, announcements }).announcements.map(
        ({ slug }) => slug,
      ),
    ).toEqual(["today", "published", "older"]);
  });
});
