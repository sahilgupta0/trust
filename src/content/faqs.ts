import { site } from "@/config/site";
import { donationInformation } from "./donations";
import { trisrotaTradition } from "./history";
import { bodaganjVisit, visitorInformation } from "./visit";
import {
  lunarPrasadSummary,
  navaratriPujaSummary,
  pujaParticipationAdvice,
  templeHoursSummary,
  weeklyPujaSummary,
  worshipTimingAdvisory,
} from "./worship";

type FAQ = {
  question: string;
  answer: string;
};

export const faqs: readonly FAQ[] = [
  {
    question: "What are the temple opening hours?",
    answer: templeHoursSummary,
  },
  {
    question: "Where is Maa Bhramari Devi Temple?",
    answer: `The temple is in ${site.locality}. Search for ${site.mapLocation.plusCode} in Google Maps or use the temple map on Plan Your Visit.`,
  },
  {
    question: "How do I get to the temple?",
    answer:
      "Take a taxi or private car from Jalpaiguri or Siliguri. If you are coming by train, arrange onward road transport from New Jalpaiguri Junction, Jalpaiguri Road or Belakoba, depending on where your train stops. If you fly into Bagdogra Airport, arrange a car or ask at the prepaid taxi counter about a trip to Bodaganj.",
  },
  {
    question: "When do puja and seva take place?",
    answer: weeklyPujaSummary,
  },
  {
    question: "How can I arrange a particular puja or take part in seva?",
    answer: pujaParticipationAdvice,
  },
  {
    question: "When is prasad distributed?",
    answer: `${lunarPrasadSummary} Ask the Trust about the distribution time before you travel.`,
  },
  {
    question: "Is there a special puja during Navaratri?",
    answer: `${navaratriPujaSummary} ${worshipTimingAdvisory}`,
  },
  {
    question: "What should I wear, and where do I leave my footwear?",
    answer:
      "Wear modest clothing and follow the posted instructions on where to remove and leave your footwear before entering the shrine.",
  },
  {
    question: "Can I bring offerings or take photographs?",
    answer:
      "Ask at the temple before bringing offerings or taking photographs of the shrine, worship or other visitors.",
  },
  {
    question: "Is step-free access available?",
    answer: visitorInformation.facilitiesAdvice,
  },
  {
    question: "Can I stay overnight at Bhakt Niwas?",
    answer: visitorInformation.accommodationAdvice,
  },
  {
    question: "Can I visit Jalpesh Shiva Temple on the same trip?",
    answer: `${bodaganjVisit.nearbyPilgrimage} The itinerary is linked on Plan Your Visit.`,
  },
  {
    question: "What is the spiritual significance of the Peeth?",
    answer: `${trisrotaTradition} Devotees at Bodaganj worship Maa Bhramari Devi.`,
  },
  {
    question: "How can I donate to the Trust?",
    answer: `${donationInformation.onlineUnavailable} ${donationInformation.paymentUnavailable}`,
  },
  {
    question: "When was the Trust established, and how is it registered?",
    answer: `The ${site.name} was established in ${site.established}. Its registration number is ${site.registrationNumber}.`,
  },
  {
    question: "How can I contact the Trust?",
    answer:
      "Use the official email link in the site footer for questions about visiting, worship or the Trust.",
  },
];
