import { notFound } from "next/navigation";
import { getCase } from "@/content/cases";
import { renderOgImage, ogImageContentType, ogImageSize } from "@/lib/seo/og-template";

export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();
  const title = item.headline ? `${item.client} — ${item.headline}` : item.client;
  return renderOgImage(title);
}