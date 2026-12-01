import { notFound } from "next/navigation";
import { getPost } from "@/content/posts";
import { renderOgImage, ogImageContentType, ogImageSize } from "@/lib/seo/og-template";

export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return renderOgImage(post.title);
}