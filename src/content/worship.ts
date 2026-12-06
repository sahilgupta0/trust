import type { PageDirectory } from "./page-content";

export const worshipPages = {
  worship: { summary: "Find information about darshan, puja and seva." },
  timings: {
    notice:
      "Please contact the Trust for current darshan and worship timings before travelling.",
    related: ["contact", "visit"],
  },
  pujas: {
    notice:
      "Please contact the Trust to ask about puja availability and arrangements.",
    related: ["contact", "worship"],
  },
  sevas: {
    notice: "Please contact the Trust to ask about seva opportunities.",
    related: ["contact", "worship"],
  },
} satisfies PageDirectory;

export type WorshipTiming = {
  observance: string;
  hours: string;
};

export const approvedWorshipTimings: readonly WorshipTiming[] = [];
