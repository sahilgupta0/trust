import { site } from "@/config/site";

export const historySummary = `At Bodaganj in Jalpaiguri, devotees revere Maa Bhramari Devi in the Shakti Peeth tradition. Historical sources also use the name Trisrota for this sacred seat.`;

export const trisrotaTradition =
  "According to the Shakti Peeth tradition, Trisrota is associated with Mata Sati’s left foot.";

export const historySections = [
  {
    id: "sati-and-the-peeths",
    heading: "Mata Sati and the Shakti Peeths",
    paragraphs: [
      "In a widely told account of the Shakti Peeths, Mata Sati died at the sacrifice of her father, Daksha. Grieving, Shiva carried her body. Vishnu is said to have divided it, and the places where the parts descended became sacred seats of the Goddess. Friederike Grenner’s study records several versions of this religious narrative.",
    ],
  },
  {
    id: "trisrota",
    heading: "Trisrota and Mata Sati’s left foot",
    paragraphs: [
      trisrotaTradition +
        " Dines Chandra Sircar’s edition of the Pithanirnaya records that association and places Trisrota at Salbari in Jalpaiguri district.",
      "Grenner’s regional fieldwork also records temple traditions near Jalpeshvar and Satkura that identify their sites with Trisrota. Bodaganj’s identification belongs to this wider regional tradition.",
    ],
  },
  {
    id: "maa-bhramari",
    heading: "Maa Bhramari Devi",
    paragraphs: [
      "The Trisrota entry in traditional Peeth lists names the Goddess as Bhramari. At Bodaganj, Maa Bhramari Devi is the focus of darshan and worship. Grenner describes the shrine’s image of the Goddess and a stone representation of the left foot that gives the local tradition a visible form.",
    ],
  },
  {
    id: "bhairava",
    heading: "Bhairava Ishvara",
    paragraphs: [
      "One traditional list names Ishvara as the Bhairava associated with Maa Bhramari Devi at Trisrota. Some accounts give the name Ambara. Both forms are recorded in sources surveyed by Grenner.",
    ],
  },
  {
    id: "bodaganj",
    heading: "Bodaganj and the Teesta region",
    paragraphs: [
      "The temple stands near Bodaganj in a rural part of Jalpaiguri district in northern West Bengal. Sircar connects the name Trisrota with the Teesta River, which is also spelled Tista in historical writing.",
    ],
  },
  {
    id: "local-devotion",
    heading: "Local devotional traditions",
    paragraphs: [
      "The Peeth’s association with Mata Sati is expressed in worship as well as in written accounts. Grenner describes a shrine below the main temple that houses the stone foot. Local reporting also records worship and the distribution of prasad during a festival gathering in Bodaganj.",
    ],
  },
  {
    id: "magh-purnima",
    heading: "Magh Purnima at Bodaganj",
    paragraphs: [
      "Siliguri Times reported the opening of a puja and fair in Bodaganj on the occasion of Magh Purnima in January 2026. The report describes worship and community gatherings as part of the past observance. For dates and arrangements for future celebrations, contact the Trust.",
    ],
  },
  {
    id: "documented-history",
    heading: "The Peeth and the registered Trust",
    paragraphs: [
      `The registered ${site.name} was established in ${site.established}. That date records the establishment of the Trust. The works below document religious traditions, descriptions of the shrine and a past local observance.`,
    ],
  },
] as const;

export const historyReferences = [
  {
    title:
      "Friederike Grenner, Śakti-Pīṭhas: The Sacred Sites of the Goddess in India (De Gruyter, 2026), chapter 3",
    href: "https://www.degruyterbrill.com/document/doi/10.1515/9783111243979/html",
  },
  {
    title:
      "Friederike Grenner, Śakti-Pīṭhas (2026), chapter 5, eastern India entries 57–59",
    href: "https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-005/pdf#page=46",
  },
  {
    title:
      "Friederike Grenner, Śakti-Pīṭhas (2026), chapter 4, Bengali Trisrota entry",
    href: "https://www.degruyterbrill.com/document/doi/10.1515/9783111243979-004/pdf#page=70",
  },
  {
    title: "Dines Chandra Sircar, The Śākta Pīṭhas (1948), p. 47, note 5",
    href: "https://www.ebharatisampat.in/pdfs/ebharati-pdf-16877649972030-SaktaPithas-DCSarkar-1948%28MDD%29.pdf#page=45",
  },
  {
    title:
      "Siliguri Times, report on the Bodaganj puja and fair, 31 January 2026",
    href: "https://siliguritimes.com/annual-puja-and-fair-of-trisrota-maa-bhramari-devi-begins-in-bodaganj-rajganj/",
  },
] as const;
