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
  geo: {
    latitude: 47.766289,
    longitude: 7.367649,
  },
  openingHours: ["Mo-Fr 08:00-18:00"] as const,
  openingHoursStructured: [
    {
      "@type": "OpeningHoursSpecification" as const,
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  officeHoursLabel: "Du lundi au vendredi, 8h–18h",
  priceRange: "À partir de 1 200 €",
  hasMap: "https://share.google/xvSrXYPSogZhcQSiv",
  areaServed: [
    "Mulhouse",
    "Illzach",
    "Mulhouse Alsace Agglomération",
    "Haut-Rhin",
    "Alsace",
    "Grand Est",
    "France",
  ],
  sameAs: [
    "https://share.google/xvSrXYPSogZhcQSiv",
    "https://www.linkedin.com/company/we-are-target",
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
} as const;

export const localSeoNav = [
  { label: "Agence marketing Mulhouse", href: "/agence-marketing-mulhouse" },
  { label: "Création de site internet Mulhouse", href: "/creation-site-internet-mulhouse" },
  { label: "Community manager Mulhouse", href: "/community-manager-mulhouse" },
  { label: "Identité visuelle Mulhouse", href: "/identite-visuelle-mulhouse" },
] as const;

export function officeAddressLine(): string {
  const { street, postalCode, city } = siteConfig.address;
  return `${siteConfig.name} — ${street}, ${postalCode} ${city}`;
}

export function officeAddressShort(): string {
  const { street, postalCode, city } = siteConfig.address;
  return `${street}, ${postalCode} ${city}`;
}

/** Lien carte Google (fiche ou recherche de secours) */
export function mapsProfileUrl(): string {
  if (isTodo(siteConfig.hasMap)) {
    const { street, postalCode, city } = siteConfig.address;
    const q = `${siteConfig.name} ${street} ${postalCode} ${city}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }
  return siteConfig.hasMap;
}

export function postalAddressForSchema() {
  const { street, postalCode, city, region, country } = siteConfig.address;
  return {
    "@type": "PostalAddress" as const,
    streetAddress: street,
    postalCode,
    addressLocality: city,
    addressRegion: region,
    addressCountry: country,
  };
}