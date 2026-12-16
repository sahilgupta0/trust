const address =
  "Village – Baropatia Notunbos, Near Bhramari Devi Temple, Bodaganj, District Jalpaiguri, West Bengal, India – 735121.";
const email = "bhramaridevishaktipeethtrust@gmail.com";
const visitorContact: {
  phone?: { display: string; dial: string };
  officeHours?: string;
} = {};
const mapLocation: {
  pin?: { latitude: number; longitude: number };
  landmarks?: readonly string[];
} = {};
const destination = mapLocation.pin
  ? `${mapLocation.pin.latitude},${mapLocation.pin.longitude}`
  : address;

export const site = {
  name: "Trishota Bhramari Devi Shakti Peeth Trust",
  displayName: "Bhramari Devi Shakti Peeth",
  established: 2026,
  registrationNumber: "IV-0402-00096/2026",
  address,
  locality: "Bodaganj, Jalpaiguri, West Bengal",
  email,
  emailHref: `mailto:${email}`,
  visitorContact,
  motto: "॥ सनातन धर्म ही हमारी पहचान ॥",
  greeting: "जय माँ भ्रामरी",
  locale: "en-IN",
  timezone: "Asia/Kolkata",
  mapLocation,
  mapSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`,
} as const;

export function getDirectionsUrl(origin?: string): string {
  const query = new URLSearchParams({
    api: "1",
    destination,
    travelmode: "driving",
  });
  if (origin) query.set("origin", origin);
  return `https://www.google.com/maps/dir/?${query}`;
}
