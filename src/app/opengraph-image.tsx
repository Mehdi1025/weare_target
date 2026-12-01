import { siteConfig } from "@/lib/site-config";
import { renderOgImage, ogImageContentType, ogImageSize } from "@/lib/seo/og-template";

export const alt = siteConfig.name;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpenGraphImage() {
  return renderOgImage("Agence marketing & communication — Mulhouse & Alsace");
}