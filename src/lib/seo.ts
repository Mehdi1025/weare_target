import type { Metadata } from "next";
import { site } from "@/content/site";

const BRAND = "Target Agency Mulhouse";

export function pageMetadata({
  title,
  description,
  path,
  robots,
}: {
  title: string;
  description?: string;
  path: string;
  robots?: Metadata["robots"];
}): Metadata {
  const desc = description ?? site.description;
  const canonical = path === "/" ? "/" : path;
  return {
    title,
    description: desc,
    alternates: { canonical },
    ...(robots ? { robots } : {}),
    openGraph: {
      title: `${title} | ${BRAND}`,
      description: desc,
      url: canonical,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${BRAND}`,
      description: desc,
      images: ["/brand/og.jpg"],
    },
  };
}

export const homeMetadata: Metadata = {
  title: {
    absolute: "Agence marketing & communication à Mulhouse | Target Agency",
  },
  description:
    "Target Agency, agence marketing à Mulhouse : branding, sites web, réseaux sociaux et publicité pour les entreprises d'Alsace et de toute la France. Parlons de votre projet.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Agence marketing & communication à Mulhouse | Target Agency",
    description:
      "Target Agency, agence marketing à Mulhouse : branding, sites web, réseaux sociaux et publicité pour les entreprises d'Alsace et de toute la France. Parlons de votre projet.",
    url: "/",
    siteName: site.name,
    locale: site.locale,
    type: "website",
    images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agence marketing & communication à Mulhouse | Target Agency",
    description:
      "Target Agency, agence marketing à Mulhouse : branding, sites web, réseaux sociaux et publicité pour les entreprises d'Alsace et de toute la France.",
    images: ["/brand/og.jpg"],
  },
};