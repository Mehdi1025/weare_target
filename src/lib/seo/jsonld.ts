import {
  filterSameAs,
  isTodo,
  localSeoNav,
  postalAddressForSchema,
  siteConfig,
} from "@/lib/site-config";

export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

function todoString(v: string): boolean {
  return isTodo(v);
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function jsonLdGraph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function geoCoordinates() {
  const lat = siteConfig.geo.latitude;
  const lng = siteConfig.geo.longitude;
  if (todoString(lat) || todoString(lng)) return undefined;
  return {
    "@type": "GeoCoordinates" as const,
    latitude: lat,
    longitude: lng,
  };
}

function openingHoursSpec() {
  if (todoString(siteConfig.openingHours)) return undefined;
  return siteConfig.openingHoursStructured;
}

export function organizationSchema() {
  const sameAs = [
    ...new Set([
      ...filterSameAs(siteConfig.sameAs),
      "https://www.instagram.com/wearetarget_agency",
      "https://www.tiktok.com/@wearetarget_agency",
    ]),
  ];

  const geo = geoCoordinates();

  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: ["We are Target", "We Are Target", "Target Agency", "wearetarget"],
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo-mark.svg`,
    image: `${siteConfig.url}/brand/og.jpg`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phoneE164,
    address: postalAddressForSchema(),
    ...(geo ? { geo } : {}),
    ...(openingHoursSpec() ? { openingHoursSpecification: openingHoursSpec() } : {}),
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Place", name })),
    ...(todoString(siteConfig.priceRange) ? {} : { priceRange: siteConfig.priceRange }),
    sameAs,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.phoneE164,
      email: siteConfig.email,
      availableLanguage: "French",
      areaServed: ["FR", "CH"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Target Agency",
      itemListElement: localSeoNav.map((item, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: item.label,
          url: `${siteConfig.url}${item.href}`,
          provider: { "@id": ORG_ID },
        },
      })),
    },
    knowsAbout: [
      "Branding",
      "création de sites web",
      "réseaux sociaux",
      "publicité en ligne",
      "CRM",
      "automatisation",
    ],
  };
}

export function webSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "fr-FR",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  const url = path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`;
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "fr-FR",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => {
      const url = item.path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${item.path}`;
      return {
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: url,
      };
    }),
  };
}

export function faqPageSchema(faq: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(serviceType: string, path: string) {
  return {
    "@type": "Service",
    serviceType,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Mulhouse" },
      { "@type": "AdministrativeArea", name: "Haut-Rhin" },
      { "@type": "AdministrativeArea", name: "Alsace" },
    ],
    url: `${siteConfig.url}${path}`,
  };
}

export function blogPostingSchema(post: {
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}) {
  return {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "fr-FR",
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    image: `${siteConfig.url}/brand/og.jpg`,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };
}

export function creativeWorkSchema(item: {
  client: string;
  summary: string;
  slug: string;
  image?: { src: string };
}) {
  return {
    "@type": "CreativeWork",
    name: item.client,
    description: item.summary,
    creator: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    image: item.image ? `${siteConfig.url}${item.image.src}` : `${siteConfig.url}/brand/og.jpg`,
    url: `${siteConfig.url}/cases/${item.slug}`,
  };
}

export function buildPageGraph({
  path,
  pageName,
  pageDescription,
  breadcrumbs,
  extra = [],
}: {
  path: string;
  pageName: string;
  pageDescription: string;
  breadcrumbs?: { name: string; path: string }[];
  extra?: Record<string, unknown>[];
}) {
  const nodes: Record<string, unknown>[] = [
    webPageSchema({ path, name: pageName, description: pageDescription }),
  ];
  if (breadcrumbs && breadcrumbs.length > 1) {
    nodes.push(breadcrumbSchema(breadcrumbs));
  }
  nodes.push(...extra);
  return jsonLdGraph(...nodes);
}

/** Layout : Organization + WebSite uniquement */
export function globalLayoutGraph() {
  return jsonLdGraph(organizationSchema(), webSiteSchema());
}

// Compat ancien import
export const professionalServiceSchema = organizationSchema;
export const localServiceSchema = serviceSchema;