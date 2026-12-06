const address =
  "Village – Baropatia Notunbos, Near Bhramari Devi Temple, Bodaganj, District Jalpaiguri, West Bengal, India – 735121.";
const email = "bhramaridevishaktipeethtrust@gmail.com";

export const site = {
  name: "Trishota Bhramari Devi Shakti Peeth Trust",
  displayName: "Bhramari Devi Shakti Peeth",
  established: 2026,
  registrationNumber: "IV-0402-00096/2026",
  address,
  locality: "Bodaganj, Jalpaiguri, West Bengal",
  email,
  emailHref: `mailto:${email}`,
  motto: "॥ सनातन धर्म ही हमारी पहचान ॥",
  greeting: "जय माँ भ्रामरी",
  locale: "en-IN",
  timezone: "Asia/Kolkata",
  mapSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
} as const;
