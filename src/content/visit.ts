import type { assets } from "@/config/assets";
import { site } from "@/config/site";
import type { PageDirectory } from "./page-content";

export const visitPages = {
  visit: {
    summary: `Directions, visitor guidelines and Bhakt Niwas information for Maa Bhramari Devi Temple in ${site.locality}.`,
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
    advice:
      "Wear modest clothing, keep phones quiet and follow posted guidance on footwear at the shrine.",
  },
  {
    title: "Offerings and photography",
    advice:
      "Ask before bringing offerings or photographing the shrine, worship or other visitors.",
  },
  {
    title: "Queues and temple grounds",
    advice:
      "Follow queue directions, keep entry and exit paths clear and leave the grounds clean.",
  },
] as const;

export const bodaganjVisit = {
  destination:
    "Ask your driver for Maa Bhramari Devi Temple in Bodaganj, Jalpaiguri. The Jalpaiguri district’s proposed day-tour circuit lists the temple as a stop from Jalpaiguri town.",
  source: {
    label: "Jalpaiguri District tourism circuit",
    href: "https://jalpaiguri.gov.in/nptcujt-bn/",
  },
  nearbyPilgrimage:
    "If you are planning a longer pilgrimage, West Bengal Tourism pairs the Bodaganj temple with Jalpesh Shiva Temple in its Jalpaiguri itinerary.",
  itinerary: {
    label: "West Bengal Tourism’s Jalpaiguri itinerary",
    href: "https://www.wbtourism.gov.in/assets/pdf/brochure/PackageTourBooklet.pdf#page=16",
  },
} as const;

export const approvedTempleRules: readonly string[] = [];
export const verifiedVisitorFacilities: readonly string[] = [];

export const travelModes = [
  {
    id: "road",
    title: "By Road",
    text: "From Jalpaiguri town or Siliguri, plan a taxi or private car to the temple in Bodaganj. From the Gajoldoba side, the West Bengal Public Works Department lists a road to Bodaganj via Milanpally. If you are hiring a car, show the driver the temple listing and agree on a pickup point and return time.",
    source: {
      label: "West Bengal Public Works Department road list",
      href: "https://pwd.wb.gov.in/roads",
    },
    origins: [
      { label: "Jalpaiguri", place: "Jalpaiguri, West Bengal, India" },
      { label: "Siliguri", place: "Siliguri, West Bengal, India" },
    ],
  },
  {
    id: "rail",
    title: "By Rail",
    text: "New Jalpaiguri Junction (NJP) is the main long-distance rail option. Jalpaiguri Road (JPE) and Belakoba (BLK) are alternatives if your train stops there. Check the station code on your ticket and arrange a road pickup from that station before travelling to Bodaganj.",
    source: {
      label: "Northeast Frontier Railway station map",
      href: "https://rb.indianrailways.gov.in/uploads/directorate/civil_engg/SystemMaps/2026/NFR%20KIR%20Divn%20Map%202026.pdf",
    },
    origins: [
      {
        label: "New Jalpaiguri Junction",
        place: "New Jalpaiguri Junction railway station, West Bengal, India",
      },
      {
        label: "Jalpaiguri Road Station",
        place: "Jalpaiguri Road railway station, West Bengal, India",
      },
      {
        label: "Belakoba Station",
        place: "Belakoba railway station, West Bengal, India",
      },
    ],
  },
  {
    id: "air",
    title: "By Air",
    text: "Fly into Bagdogra Airport (IXB), near Siliguri. Book a car for the onward road journey or ask the airport’s prepaid taxi counter whether it serves Bodaganj. Confirm the temple drop-off and leave time between landing and the end of darshan.",
    source: {
      label: "Air India’s Bagdogra Airport guide",
      href: "https://www.airindia.com/in/en/travel-information/airport-information/siliguri.html",
    },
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
