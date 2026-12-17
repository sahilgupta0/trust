const address =
  "Village – Baropatia Notunbos, Near Bhramari Devi Temple, Bodaganj, District Jalpaiguri, West Bengal, India – 735121.";
const email = "bhramaridevishaktipeethtrust@gmail.com";
const visitorContact: {
  phone?: { display: string; dial: string };
  officeHours?: string;
} = {};
const mapLocation = {
  name: "Shree Trishrota Maa Bhramoree Debir Shaktipeeth Temple, Bodaganj",
  placeId: "ChIJSxu1Ajpu5DkRoDm3PAyZsA8",
  plusCode: "MJ3C+X48, Bodaganj",
} as const;
const mapSearch = new URLSearchParams({
  api: "1",
  query: mapLocation.name,
  query_place_id: mapLocation.placeId,
});

export const site = {
  name: "Trishota Bhramari Devi Shakti Peeth Trust",
  shortName: "Bhramari Devi Trust",
  displayName: "Bhramari Devi Shakti Peeth",
  url: "https://bhramaridevishaktipeeth.com",
  established: 2026,
  registrationNumber: "IV-0402-00096/2026",
  address,
  postalAddress: {
    streetAddress:
      "Village – Baropatia Notunbos, Near Bhramari Devi Temple, Bodaganj",
    addressLocality: "Bodaganj",
    addressDistrict: "Jalpaiguri",
    addressRegion: "West Bengal",
    postalCode: "735121",
    addressCountry: "IN",
  },
  locality: "Bodaganj, Jalpaiguri, West Bengal",
  email,
  emailHref: `mailto:${email}`,
  visitorContact,
  motto: "॥ सनातन धर्म ही हमारी पहचान ॥",
  greeting: "जय माँ भ्रामरी",
  locale: "en-IN",
  timezone: "Asia/Kolkata",
  mapLocation,
  mapSearchUrl: `https://www.google.com/maps/search/?${mapSearch}`,
} as const;

export function getDirectionsUrl(origin?: string): string {
  const query = new URLSearchParams({
    api: "1",
    destination: mapLocation.name,
    destination_place_id: mapLocation.placeId,
    travelmode: "driving",
  });
  if (origin) query.set("origin", origin);
  return `https://www.google.com/maps/dir/?${query}`;
}
