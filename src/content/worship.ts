import type { assets } from "@/config/assets";
import type { PageDirectory } from "./page-content";
import type { CalendarDate } from "./publication";

export const templeHours = "10:00 AM to 6:00 PM";
export const templeHoursSummary = `The temple is open daily from ${templeHours} IST.`;
export const weeklyPujaSummary =
  "Puja is performed daily. Major puja and seva take place on Tuesdays and Saturdays.";
export const lunarPrasadSummary =
  "Prasad is distributed on the full moon (Purnima) and new moon (Amavasya).";
export const navaratriPujaSummary = "Special puja is held during Navaratri.";
export const worshipTimingAdvisory =
  "For festival-day timings and prasad distribution times, check with the Trust before travelling.";
export const pujaParticipationAdvice =
  "For a particular puja or to take part in seva, email the Trust using the address in the footer with the date of your visit. Ask about the time and any offerings to bring.";

export const worshipPages = {
  timings: {
    summary: "Regular temple opening hours in India Standard Time (IST).",
    related: ["pujas"],
  },
  pujas: {
    summary:
      "Daily puja, weekly seva, lunar observances and Navaratri worship.",
  },
} satisfies PageDirectory;

type WorshipTiming = {
  id: string;
  observance: string;
  hours: string;
};

type ScheduleException = WorshipTiming & {
  startsOn: CalendarDate;
  endsOn?: CalendarDate;
};

type WorshipSchedule = {
  daily: readonly WorshipTiming[];
  exceptions: readonly ScheduleException[];
  updatedOn?: CalendarDate;
};

export const approvedWorshipSchedule: WorshipSchedule = {
  daily: [
    {
      id: "temple-hours",
      observance: "Temple opening hours",
      hours: templeHours,
    },
  ],
  exceptions: [],
};

type PujaObservance = { occasion: string; description: string };

export const pujaObservances: readonly PujaObservance[] = [
  {
    occasion: "Every day",
    description: "Daily puja is performed for Maa Bhramari Devi.",
  },
  {
    occasion: "Tuesdays and Saturdays",
    description: "Major puja and seva take place on these days.",
  },
  {
    occasion: "Purnima and Amavasya",
    description: lunarPrasadSummary,
  },
  {
    occasion: "Navaratri",
    description: navaratriPujaSummary,
  },
];

export const maghPurnimaReport = {
  description:
    "Siliguri Times reported a puja and fair for Magh Purnima in Bodaganj in 2026, with prasad arranged for devotees. Check with the Trust for dates and arrangements for future observances.",
  source: {
    label: "Siliguri Times report on the 2026 puja and fair",
    href: "https://siliguritimes.com/annual-puja-and-fair-of-trisrota-maa-bhramari-devi-begins-in-bodaganj-rajganj/",
  },
} as const;

type Puja = {
  id: string;
  name: string;
  description: string;
  availability?: string;
  contribution?: string;
  enquiryInstructions?: string;
  significance?: string;
  image?: keyof typeof assets;
  duration?: string;
  instructions?: string;
  materials?: readonly string[];
};

export const approvedPujas: readonly Puja[] = [];
