import type { Metadata } from "next";
import { seoCopy } from "@/lib/seo/copy";
import { siteConfig } from "@/lib/site-config";

const BRAND_SUFFIX = "Target Agency";
const DEFAULT_OG = "/brand/og.jpg";

function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  return path.replace(/\/$/, "") || "/";
}

function absoluteCanonical(path: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const p = canonicalPath(path);
  return p === "/" ? `${base}/` : `${base}${p}`;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  noindex,
  type = "website",
  titleAbsolute,
}: {
  /** Sans suffixe « | Target Agency » */
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
  /** Title complet (home), ignore le template */
  titleAbsolute?: string;
}): Metadata {
  const canonical = canonicalPath(path);
  const ogImage = image ?? DEFAULT_OG;
  const robots = noindex
    ? { index: false as const, follow: true as const }
    : {
        index: true as const,
        follow: true as const,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      };

  const ogTitle = titleAbsolute ?? `${title} | ${BRAND_SUFFIX}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: titleAbsolute ? { absolute: titleAbsolute } : title,
    description,
    alternates: { canonical },
    robots,
    openGraph: {
      title: ogTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}

export const rootMetadataExtras: Metadata = {
  applicationName: siteConfig.name,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/brand/logo-mark.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon-48.png",
  },
};

export const HOME_TITLE_ABSOLUTE = "Agence marketing à Mulhouse | Target Agency";

const DESC_PAD = " — Target Agency, agence à Mulhouse.";

/** Titre court avant suffixe « | Target Agency » (max ~42 car. → ≤60 avec suffixe) */
export function fitTitleSegment(text: string, max = 38): string {
  const t = text.trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

export function fitDescription(text: string, min = 140, max = 158): string {
  let t = text.trim();
  if (t.length < min) {
    t = `${t}${DESC_PAD}`.trim();
  }
  if (t.length > max) return `${t.slice(0, max - 1).trim()}…`;
  return t;
}

export const homeMetadata: Metadata = {
  ...buildMetadata({
    title: "Agence marketing Mulhouse",
    description: fitDescription(seoCopy.home.description),
    path: "/",
    titleAbsolute: HOME_TITLE_ABSOLUTE,
  }),
};