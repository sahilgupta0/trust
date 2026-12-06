import type { PageDirectory } from "./page-content";

export const informationPages = {
  faqs: {
    notice:
      "For help preparing a visit, start with the location and contact information.",
    related: ["guide", "timings", "contact"],
  },
  more: {
    summary:
      "Find public records, volunteering information and the Trust’s policies.",
  },
  reports: { notice: "There are currently no published reports or tenders." },
  volunteer: {
    notice: "Please contact the Trust for current volunteering information.",
    related: ["contact"],
  },
  privacy: {
    notice: "The Trust’s privacy policy is pending review and publication.",
    related: ["contact"],
  },
  terms: {
    notice:
      "The Trust’s terms and conditions are pending review and publication.",
    related: ["contact"],
  },
  donationPolicy: {
    notice:
      "The Trust’s donation and refund policy is pending review and publication.",
    related: ["donations", "contact"],
  },
} satisfies PageDirectory;
