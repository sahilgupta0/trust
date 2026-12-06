import { notices, type Notice } from "./home";
import {
  announcements,
  events,
  type Announcement,
  type TempleEvent,
} from "./media";
import { templeDate } from "./publication";

type HomeFeeds = {
  notices: readonly Notice[];
  events: readonly TempleEvent[];
  announcements: readonly Announcement[];
};

const homeFeeds: HomeFeeds = { notices, events, announcements };

export function getHomeUpdates(now: Date, feeds = homeFeeds) {
  const today = templeDate(now);
  return {
    notices: feeds.notices
      .filter(
        (notice) =>
          notice.status === "published" &&
          notice.publishedOn <= today &&
          (notice.visibleFrom ?? notice.publishedOn) <= today &&
          (!notice.visibleThrough || notice.visibleThrough >= today),
      )
      .sort((first, second) => {
        if (first.priority !== second.priority)
          return first.priority === "important" ? -1 : 1;
        return second.publishedOn.localeCompare(first.publishedOn);
      }),
    events: feeds.events
      .filter(
        (event) =>
          event.status === "published" &&
          event.publishedOn <= today &&
          event.state === "scheduled" &&
          (event.endsOn ?? event.startsOn) >= today,
      )
      .sort((first, second) => first.startsOn.localeCompare(second.startsOn))
      .slice(0, 3),
    announcements: feeds.announcements
      .filter(
        (item) => item.status === "published" && item.publishedOn <= today,
      )
      .sort((first, second) =>
        second.publishedOn.localeCompare(first.publishedOn),
      )
      .slice(0, 3),
  };
}
