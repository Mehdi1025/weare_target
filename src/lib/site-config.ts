/** Config centrale SEO / NAP — les valeurs [TODO] ne doivent pas être exposées en prod. */

export function isTodo(value: string): boolean {
  return value.trimStart().startsWith("[TODO");
}

export function filterSameAs(urls: readonly string[]): string[] {
  return urls.filter((u) => !isTodo(u));
}

export const siteConfig = {
  name: "Target Agency",
  legalName: "We are Target SAS",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wearetarget.fr",
  phone: "+33 6 95 18 32 48",
  phoneE164: "+33695183248",
  email: "hello@wearetarget.fr",
  address: {
    street: "Centre d'Affaires Ulysse, 9 avenue d'Italie",
    postalCode: "68110",
    city: "Illzach",
    region: "Grand Est",
    country: "FR",
  },
  areaServed: ["Mulhouse", "Illzach", "Mulhouse Alsace Agglomération", "Haut-Rhin", "Alsace", "Grand Est", "France"],
  sameAs: [
    "[TODO: URL fiche Google Business Profile]",
    "[TODO: URL LinkedIn entreprise]",
    "https://www.instagram.com/wearetarget_agency",
    "[TODO: URL Malt]",
  ],
  locale: "fr_FR" as const,
  tagline: "Agence de Marketing digital & de communication",
  description:
    "Target Agency, agence marketing à Mulhouse : branding, sites web, réseaux sociaux et publicité pour les entreprises d'Alsace et de toute la France. Parlons de votre projet.",
  locationLabel:
    "Basée à Illzach, aux portes de Mulhouse, on accompagne les entreprises d'Alsace et de toute la France.",
  parisRegisteredOffice: "50 avenue des Champs-Élysées, 75008 Paris",
  founder: { name: "Adam Fisli", role: "Fondateur" },
  booking: "https://calendar.app.google/zdGA6TjWZsBzguja9",
  geo: {
    latitude: "[TODO: latitude bureau Illzach]",
    longitude: "[TODO: longitude bureau Illzach]",
  },
  openingHours: "[TODO: horaires d'ouverture bureau]",
  openingHoursStructured: [] as {
    "@type": "OpeningHoursSpecification";
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }[],
  priceRange: "[TODO: fourchette de prix, ex. €€]",
} as const;

export const localSeoNav = [
  { label: "Agence marketing Mulhouse", href: "/agence-marketing-mulhouse" },
  { label: "Création de site internet Mulhouse", href: "/creation-site-internet-mulhouse" },
  { label: "Community manager Mulhouse", href: "/community-manager-mulhouse" },
  { label: "Identité visuelle Mulhouse", href: "/identite-visuelle-mulhouse" },
] as const;

export function officeAddressLine(): string {
  const { street, postalCode, city } = siteConfig.address;
  if (isTodo(street) || isTodo(postalCode)) {
    return `Target Agency — Mulhouse (Haut-Rhin)`;
  }
  return `Target Agency — ${street}, ${postalCode} ${city}`;
}

export function officeAddressShort(): string {
  const { street, postalCode, city } = siteConfig.address;
  if (isTodo(street) || isTodo(postalCode)) {
    return `Mulhouse (Haut-Rhin)`;
  }
  return `${street}, ${postalCode} ${city}`;
}

export function googleMapsSearchUrl(): string {
  const { street, postalCode, city } = siteConfig.address;
  const q = isTodo(street)
    ? `Target Agency ${city}`
    : `${siteConfig.name} ${street} ${postalCode} ${city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function postalAddressForSchema() {
  const { street, postalCode, city, region, country } = siteConfig.address;
  if (isTodo(street) || isTodo(postalCode)) {
    return {
      "@type": "PostalAddress" as const,
      addressLocality: city,
      addressRegion: region,
      addressCountry: country,
    };
  }
  return {
    "@type": "PostalAddress" as const,
    streetAddress: street,
    postalCode,
    addressLocality: city,
    addressRegion: region,
    addressCountry: country,
  };
}