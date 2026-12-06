import type { PageDirectory } from "./page-content";

export const visitPages = {
  visit: {
    summary:
      "Find the registered address and get in touch before travelling to Bodaganj.",
  },
  guide: {
    notice:
      "Please confirm darshan timings, visitor facilities and accessibility arrangements with the Trust before you travel.",
    related: ["timings", "contact"],
  },
  guidelines: {
    notice: "Please contact the Trust for current visitor guidelines.",
    related: ["contact", "guide"],
  },
  travel: {
    details: "location",
    related: ["location", "contact"],
  },
  accommodation: {
    notice:
      "Please contact the Trust for the latest information regarding accommodation arrangements.",
    related: ["contact", "visit"],
  },
  location: {
    details: "location",
    related: ["travel", "contact"],
  },
  contact: {
    details: "contact",
    related: ["location", "enquiry"],
  },
  enquiry: {
    notice: "For enquiries, please email the Trust.",
    details: "contact",
    related: ["contact", "visit"],
  },
} satisfies PageDirectory;
