import type { PageDirectory } from "./page-content";

export const donationPages = {
  donations: {
    summary: "Contact the Trust for information about voluntary contributions.",
  },
  purposes: {
    notice: "Please contact the Trust about approved donation purposes.",
    related: ["contact", "donations"],
  },
  donate: {
    notice:
      "Online donations are currently unavailable. Please contact the Trust for donation information.",
    related: ["contact", "purposes"],
  },
  receipts: {
    notice: "Please contact the Trust for assistance with donation receipts.",
    related: ["contact", "donations"],
  },
} satisfies PageDirectory;
