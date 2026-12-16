import { site } from "@/config/site";
import type { RouteKey } from "@/config/navigation";
import { donationInformation } from "./donations";
import { trisrotaTradition } from "./history";
import { visitorInformation } from "./visit";
import { templeHoursSummary, weeklyPujaSummary } from "./worship";

type FAQ = {
  question: string;
  answer: string;
  route: RouteKey;
  linkLabel?: string;
};
type FAQGroup = { id: string; heading: string; entries: readonly FAQ[] };

export const faqSummary =
  "Answers to common questions about worship, travel, accommodation and temple etiquette.";

export const faqGroups: readonly FAQGroup[] = [
  {
    id: "general",
    heading: "General Information",
    entries: [
      {
        question: `Where is ${site.displayName} located?`,
        answer: `The Peeth is in ${site.locality}. The travel page lists the registered address near the temple.`,
        route: "travel",
      },
    ],
  },
  {
    id: "history",
    heading: "Temple History",
    entries: [
      {
        question: "What is the spiritual significance of the Peeth?",
        answer:
          trisrotaTradition +
          " Devotees at Bodaganj worship Maa Bhramari Devi.",
        route: "history",
      },
    ],
  },
  {
    id: "darshan",
    heading: "Darshan",
    entries: [
      {
        question: "What are the temple opening hours?",
        answer: templeHoursSummary,
        route: "timings",
      },
    ],
  },
  {
    id: "worship",
    heading: "Puja and Seva",
    entries: [
      {
        question: "When do puja and seva take place?",
        answer: weeklyPujaSummary,
        route: "pujas",
      },
    ],
  },
  {
    id: "donations",
    heading: "Donations",
    entries: [
      {
        question: "How can I donate to the Trust?",
        answer:
          donationInformation.onlineUnavailable +
          " " +
          donationInformation.paymentUnavailable,
        route: "donations",
      },
    ],
  },
  {
    id: "travel",
    heading: "Travel",
    entries: [
      {
        question: "How can I reach Bodaganj?",
        answer:
          "Use the travel page to plan a road journey from Jalpaiguri, Siliguri, a regional railway station or Bagdogra Airport. Confirm the final approach with the Trust.",
        route: "travel",
      },
    ],
  },
  {
    id: "accommodation",
    heading: "Accommodation",
    entries: [
      {
        question: "Is accommodation available?",
        answer: visitorInformation.accommodationAdvice,
        route: "visit",
      },
    ],
  },
  {
    id: "guidelines",
    heading: "Temple Guidelines",
    entries: [
      {
        question: "What should I check before visiting?",
        answer:
          "Ask the Trust about current worship and visitor arrangements. Follow posted instructions on footwear, photography and queues when you arrive.",
        route: "visit",
      },
    ],
  },
];
