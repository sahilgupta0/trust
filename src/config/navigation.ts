export const routes = {
  home: { label: "Home", href: "/" },
  history: { label: "History of the Peeth", href: "/history" },
  about: { label: "About Us", href: "/about" },
  peeth: { label: "About the Peeth", href: "/about/peeth" },
  trust: { label: "About the Trust", href: "/about/trust" },
  trustees: { label: "Trustees", href: "/about/trustees" },
  worship: { label: "Darshan, Puja & Seva", href: "/darshan-puja-seva" },
  timings: { label: "Darshan Timings", href: "/darshan-puja-seva/timings" },
  pujas: { label: "Pujas", href: "/darshan-puja-seva/pujas" },
  donations: { label: "Donations", href: "/donations" },
  visit: { label: "Plan Your Visit", href: "/plan-your-visit" },
  travel: { label: "How to Reach", href: "/plan-your-visit/how-to-reach" },
  media: { label: "Events & Media", href: "/events-news-media" },
  events: { label: "Events & Festivals", href: "/events-news-media/events" },
  gallery: { label: "Photo Gallery", href: "/events-news-media/gallery" },
  faqs: { label: "FAQs", href: "/faqs" },
} as const;

export type RouteKey = keyof typeof routes;
export type PublicRouteKey = Exclude<RouteKey, "home">;
export const institutionalRoutes = [
  "history",
  "about",
  "peeth",
  "trust",
  "trustees",
] as const satisfies readonly PublicRouteKey[];
export type InstitutionalRouteKey = (typeof institutionalRoutes)[number];
export const publicationRoutes = [
  "media",
  "events",
  "gallery",
] as const satisfies readonly PublicRouteKey[];
export type PublicationRouteKey = (typeof publicationRoutes)[number];
export type PublicContentHref =
  | (typeof routes)[RouteKey]["href"]
  | `${typeof routes.events.href}/${string}`
  | `https://${string}`;
export type NavigationGroup = {
  route: RouteKey;
  compactLabel?: string;
  children?: readonly RouteKey[];
};

export const primaryNavigation: readonly NavigationGroup[] = [
  { route: "home" },
  { route: "history", compactLabel: "History" },
  { route: "about", children: ["peeth", "trust", "trustees"] },
  { route: "worship", children: ["timings", "pujas"] },
  { route: "donations" },
  { route: "visit", children: ["travel"] },
  { route: "media", children: ["events", "gallery"] },
  { route: "faqs" },
];

export const utilityNavigation = ["timings"] as const;

export const footerNavigation = [
  { label: "The Peeth", routes: ["history", "trust"] },
  {
    label: "Pilgrim Information",
    routes: ["visit", "timings", "donations"],
  },
] as const satisfies readonly { label: string; routes: readonly RouteKey[] }[];
