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
  id: "published",
  title: "Test announcement",
  summary: "Test content",
  status: "published",
  publishedOn: "2026-12-04",
  href: "/events-news-media/news",
};
const event: TempleEvent = {
  ...announcement,
  state: "scheduled",
  startsOn: "2026-12-06",
  href: "/events-news-media/events",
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
      { ...event, id: "further", startsOn: "2026-12-09" },
      { ...event, id: "tomorrow" },
      { ...event, id: "later", startsOn: "2026-12-08" },
      {
        ...event,
        id: "underway",
        startsOn: "2026-12-04",
        endsOn: "2026-12-05",
      },
      { ...event, id: "past", startsOn: "2026-12-04" },
      { ...event, id: "draft", status: "draft" },
      { ...event, id: "not-yet-published", publishedOn: "2026-12-06" },
      { ...event, id: "cancelled", state: "cancelled" },
      { ...event, id: "postponed", state: "postponed" },
    ];

    expect(
      getHomeUpdates(now, { ...emptyFeeds, events }).events.map(({ id }) => id),
    ).toEqual(["underway", "tomorrow", "later"]);
  });

  it("returns the three latest announcements that are public on the current date", () => {
    const announcements: Announcement[] = [
      announcement,
      { ...announcement, id: "oldest", publishedOn: "2026-12-01" },
      { ...announcement, id: "older", publishedOn: "2026-12-02" },
      { ...announcement, id: "today", publishedOn: "2026-12-05" },
      { ...announcement, id: "draft", status: "draft" },
      { ...announcement, id: "future", publishedOn: "2026-12-06" },
    ];

    expect(
      getHomeUpdates(now, { ...emptyFeeds, announcements }).announcements.map(
        ({ id }) => id,
      ),
    ).toEqual(["today", "published", "older"]);
  });
});
