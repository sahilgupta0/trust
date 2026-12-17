import { assets, publicAssetPath } from "@/config/assets";
import { canonicalUrl, defaultDescription } from "@/config/seo";
import { site } from "@/config/site";
import { socialLinks } from "@/config/social";

function postalAddressSchema() {
  return {
    "@type": "PostalAddress",
    streetAddress: site.postalAddress.streetAddress,
    addressLocality: site.postalAddress.addressLocality,
    addressRegion: site.postalAddress.addressRegion,
    postalCode: site.postalAddress.postalCode,
    addressCountry: site.postalAddress.addressCountry,
  };
}

export function organizationSchema() {
  return {
    "@type": ["NGO", "Organization"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: [site.shortName, site.displayName],
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}${publicAssetPath(assets.siteIcon.src)}`,
      width: assets.siteIcon.width,
      height: assets.siteIcon.height,
    },
    email: site.email,
    foundingDate: String(site.established),
    identifier: site.registrationNumber,
    address: postalAddressSchema(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "devotee and pilgrim enquiries",
      email: site.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Bengali"],
    },
    ...(socialLinks.length > 0
      ? { sameAs: socialLinks.map(({ href }) => href) }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: [site.displayName, site.shortName],
    url: site.url,
    inLanguage: site.locale,
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function globalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema()],
  };
}

export function templeSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["HinduTemple", "PlaceOfWorship"],
    "@id": `${site.url}/#temple`,
    name: "Maa Bhramari Devi Temple (Trishota Shakti Peeth)",
    alternateName: [
      "Trishota Peeth",
      "Trisrota Shakti Peeth",
      "Bhramari Devi Temple",
      "Bhramari Devi Shakti Peeth",
      site.mapLocation.name,
    ],
    description: defaultDescription,
    url: site.url,
    hasMap: site.mapSearchUrl,
    email: site.email,
    publicAccess: true,
    isAccessibleForFree: true,
    address: postalAddressSchema(),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    image: [
      `${site.url}${publicAssetPath(assets.bodaganjEntranceSign.src)}`,
      `${site.url}${publicAssetPath(assets.bhramariDeviShrine.src)}`,
      `${site.url}${publicAssetPath(assets.templeRoofAndBanyan.src)}`,
      `${site.url}${publicAssetPath(assets.vermilionShrine.src)}`,
    ],
    maintainer: { "@id": `${site.url}/#organization` },
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function breadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: canonicalUrl(path),
    })),
  };
}

export function faqPageSchema(
  items: readonly { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}
