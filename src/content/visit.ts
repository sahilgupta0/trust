import type { assets } from "@/config/assets";
import { site } from "@/config/site";
import type { PageDirectory } from "./page-content";

export const visitPages = {
  visit: {
    summary: `A pilgrim guide to Maa Bhramari Devi Temple in ${site.locality}, with visitor guidelines and Bhakt Niwas information.`,
  },
  travel: {
    summary: "Find the temple in Bodaganj and plan the journey by road, rail or air.",
  },
} satisfies PageDirectory;

export const visitorInformation = {
  facilitiesAdvice:
    "If anyone in your group needs step-free access, a place to sit while waiting, or help getting from the drop-off point to the shrine, check with the Trust before you travel. Ask about parking, toilets and drinking water if you need to plan around them.",
  festivalAdvice:
    "Allow extra time for queues on major puja days and during Navaratri. Ask the Trust in advance about any changes to access or worship timings.",
  accommodationAdvice:
    "Check Bhakt Niwas availability, any room charges and check-in arrangements with the Trust before planning an overnight stay. Use the email address in the footer and include your dates, group size and any access needs.",
} as const;

export const generalVisitorGuidance = [
  {
    title: "Dress and conduct",
    advice: "Wear modest clothing, keep phones quiet and follow posted guidance on footwear at the shrine.",
  },
  {
    title: "Offerings and photography",
    advice: "Ask before bringing offerings or photographing the shrine, worship or other visitors.",
  },
  {
    title: "Queues and temple grounds",
    advice: "Follow queue directions, keep entry and exit paths clear and leave the grounds clean.",
  },
] as const;

export const bodaganjVisit = {
  destination: "Ask your driver for Maa Bhramari Devi Temple in Bodaganj, Jalpaiguri. The Jalpaiguri district’s proposed day-tour circuit lists the temple as a stop from Jalpaiguri town.",
  source: {
    label: "Jalpaiguri District tourism circuit",
    href: "https://jalpaiguri.gov.in/nptcujt-bn/",
  },
  nearbyPilgrimage: "If you are planning a longer pilgrimage, West Bengal Tourism pairs the Bodaganj temple with Jalpesh Shiva Temple in its Jalpaiguri itinerary.",
  itinerary: {
    label: "West Bengal Tourism’s Jalpaiguri itinerary",
    href: "https://www.wbtourism.gov.in/assets/pdf/brochure/PackageTourBooklet.pdf#page=16",
  },
} as const;

export const approvedTempleRules: readonly string[] = [];
export const verifiedVisitorFacilities: readonly string[] = [];

export const regionalTravelSource = {
  label: "Jalpaiguri District travel information",
  href: "https://jalpaiguri.gov.in/tourist-place/photography-tourism/",
} as const;

export const travelModes = [
  {
    id: "road",
    title: "By Road",
    text: "Plan the road journey from Jalpaiguri or Siliguri. If you are hiring a vehicle, arrange the return or pickup before leaving for Bodaganj.",
    origins: [
      { label: "Jalpaiguri", place: "Jalpaiguri, West Bengal, India" },
      { label: "Siliguri", place: "Siliguri, West Bengal, India" },
    ],
  },
  {
    id: "train",
    title: "By Train",
    text: "New Jalpaiguri Junction (NJP) and Jalpaiguri Road (JPE) are regional rail options. Check which station your train serves and arrange onward transport by road.",
    origins: [
      {
        label: "New Jalpaiguri Junction",
        place: "New Jalpaiguri Junction railway station, West Bengal, India",
      },
      {
        label: "Jalpaiguri Road Station",
        place: "Jalpaiguri Road railway station, West Bengal, India",
      },
    ],
  },
  {
    id: "air",
    title: "By Air",
    text: "From Bagdogra Airport, arrange a road transfer to Bodaganj.",
    origins: [
      {
        label: "Bagdogra Airport",
        place: "Bagdogra Airport, West Bengal, India",
      },
    ],
  },
] as const;

type AccommodationInfo = {
  available?: boolean;
  rooms?: readonly {
    category: string;
    description?: string;
    tariff?: string;
  }[];
  facilities?: readonly string[];
  arrival?: string;
  departure?: string;
  guidelines?: readonly string[];
  photos?: readonly (keyof typeof assets)[];
};

export const approvedAccommodation: AccommodationInfo = {};
