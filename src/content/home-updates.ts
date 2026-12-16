import { notices, type Notice } from "./home";
import { events, type TempleEvent } from "./media";
import { eventIndex } from "./media-index";
import { templeDate } from "./publication";

type HomeFeeds = {
  notices: readonly Notice[];
  events: readonly TempleEvent[];
};

const homeFeeds: HomeFeeds = { notices, events };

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
    events: eventIndex(feeds.events, now)
      .upcoming.slice(0, 3)
      .map(({ item }) => item),
  };
}
