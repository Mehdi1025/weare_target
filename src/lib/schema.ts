import { siteConfig, filterSameAs, postalAddressForSchema } from "@/lib/site-config";
import { socials } from "@/content/site";

const ORG_ID = `${siteConfig.url}/#agency`;

export function professionalServiceSchema() {
  const sameAs = [...new Set([...filterSameAs(siteConfig.sameAs), ...socials.map((s) => s.href)])];
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: ["We are Target", "We Are Target", "WE ARE TARGET", "Target Agency", "wearetarget"],
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo-mark.svg`,
    image: `${siteConfig.url}/brand/og.jpg`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: postalAddressForSchema(),
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Place", name })),
    sameAs,
    founder: { "@type": "Person", name: siteConfig.founder.name },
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
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "fr-FR",
    publisher: { "@id": ORG_ID },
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

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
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
  image?: { src: string; alt: string };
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

export function localServiceSchema(serviceType: string, path: string) {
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

export function jsonLdGraph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export { ORG_ID };