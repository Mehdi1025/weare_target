import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { posts } from "@/content/posts";
import { siteConfig } from "@/lib/site-config";

const localRoutes = [
  "/agence-marketing-mulhouse",
  "/creation-site-internet-mulhouse",
  "/community-manager-mulhouse",
  "/identite-visuelle-mulhouse",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/cases",
    "/blog",
    "/about-us",
    "/career",
    "/contacts",
    "/legal",
    ...localRoutes,
  ];
  return [
    ...staticRoutes.map((r) => ({
      url: r === "" ? siteConfig.url : `${siteConfig.url}${r}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: r === "" ? 1 : r.startsWith("/agence-marketing") ? 0.9 : 0.8,
    })),
    ...cases.map((c) => ({
      url: `${siteConfig.url}/cases/${c.slug}`,
      lastModified: now,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${siteConfig.url}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      priority: 0.6,
    })),
  ];
}