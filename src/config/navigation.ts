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
  sevas: { label: "Sevas", href: "/darshan-puja-seva/sevas" },
  donations: { label: "Donations", href: "/donations" },
  purposes: { label: "Donation Purposes", href: "/donations/purposes" },
  donate: { label: "Donate Now", href: "/donations/donate" },
  receipts: { label: "Donation Receipts", href: "/donations/receipts" },
  visit: { label: "Plan Your Visit", href: "/plan-your-visit" },
  guide: { label: "Pilgrim Guide", href: "/plan-your-visit/pilgrim-guide" },
  guidelines: {
    label: "Visitor Guidelines",
    href: "/plan-your-visit/guidelines",
  },
  travel: { label: "How to Reach", href: "/plan-your-visit/how-to-reach" },
  accommodation: { label: "Bhakt Niwas", href: "/plan-your-visit/bhakt-niwas" },
  location: { label: "Temple Location", href: "/plan-your-visit/location" },
  contact: { label: "Contact Us", href: "/plan-your-visit/contact" },
  enquiry: { label: "Enquiries", href: "/plan-your-visit/enquiry" },
  media: { label: "Events, News & Media", href: "/events-news-media" },
  events: { label: "Events & Festivals", href: "/events-news-media/events" },
  news: { label: "News & Announcements", href: "/events-news-media/news" },
  gallery: { label: "Photo Gallery", href: "/events-news-media/gallery" },
  downloads: {
    label: "Audio & Downloads",
    href: "/events-news-media/downloads",
  },
  faqs: { label: "FAQs", href: "/faqs" },
  more: { label: "More Information", href: "/more-information" },
  reports: {
    label: "Reports & Tenders",
    href: "/more-information/reports-tenders",
  },
  volunteer: { label: "Volunteering", href: "/more-information/volunteer" },
  privacy: {
    label: "Privacy Policy",
    href: "/more-information/privacy-policy",
  },
  terms: {
    label: "Terms & Conditions",
    href: "/more-information/terms-and-conditions",
  },
  donationPolicy: {
    label: "Donation & Refund Policy",
    href: "/more-information/donation-policy",
  },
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
export type PublicContentHref =
  (typeof routes)[RouteKey]["href"] | `https://${string}`;
export type NavigationGroup = {
  route: RouteKey;
  compactLabel?: string;
  children?: readonly RouteKey[];
};

export const primaryNavigation: readonly NavigationGroup[] = [
  { route: "home" },
  { route: "history", compactLabel: "History" },
  { route: "about", children: ["peeth", "trust", "trustees", "history"] },
  { route: "worship", children: ["timings", "pujas", "sevas"] },
  { route: "donations", children: ["purposes", "donate", "receipts"] },
  {
    route: "visit",
    children: [
      "guide",
      "guidelines",
      "travel",
      "accommodation",
      "location",
      "contact",
      "enquiry",
    ],
  },
  { route: "media", children: ["events", "news", "gallery", "downloads"] },
  { route: "faqs" },
  {
    route: "more",
    compactLabel: "More",
    children: ["reports", "volunteer", "privacy", "terms", "donationPolicy"],
  },
];

export const utilityNavigation = ["timings", "contact"] as const;

export const footerNavigation = [
  { label: "The Peeth", routes: ["history", "trust", "trustees", "gallery"] },
  {
    label: "Pilgrim Information",
    routes: ["timings", "pujas", "sevas", "visit", "donations"],
  },
] as const satisfies readonly { label: string; routes: readonly RouteKey[] }[];

export const footerPolicies = ["privacy", "terms", "donationPolicy"] as const;
