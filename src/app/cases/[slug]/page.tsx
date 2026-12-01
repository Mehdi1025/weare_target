import { notFound } from "next/navigation";
import { cases, getCase } from "@/content/cases";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageGraph, creativeWorkSchema } from "@/lib/seo/jsonld";
import { buildMetadata, fitDescription, fitTitleSegment } from "@/lib/seo/metadata";
import { DmcCaseStudy } from "@/components/dmc/DmcCaseStudy";
import { CaseStudyPage } from "@/components/cases/CaseStudyPage";
import { dmc } from "@/content/case-studies/dripmycard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return {};
  const descriptionRaw =
    item.layout === "dripmycard"
      ? dmc.summary
      : item.story
        ? `${item.summary} ${item.story[0]}`
        : `${item.summary} Étude de cas par Target Agency, agence marketing à Mulhouse.`;
  const titleRaw = item.headline ? `${item.client} — ${item.headline}` : item.client;
  const meta = buildMetadata({
    title: fitTitleSegment(titleRaw),
    description: fitDescription(descriptionRaw),
    path: `/cases/${item.slug}`,
    type: "article",
  });
  const og = item.hero ?? item.image;
  if (og && meta.openGraph) {
    meta.openGraph.images = [{ url: og.src, width: og.w, height: og.h, alt: og.alt }];
    if (meta.twitter) meta.twitter.images = [og.src];
  }
  return meta;
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const idx = cases.findIndex((c) => c.slug === item.slug);
  const next = cases[(idx + 1) % cases.length];

  const pageDescription =
    item.layout === "dripmycard" ? dmc.summary : item.summary;
  const ld = buildPageGraph({
    path: `/cases/${item.slug}`,
    pageName: item.client,
    pageDescription,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Réalisations", path: "/cases" },
      { name: item.client, path: `/cases/${item.slug}` },
    ],
    extra: [
      creativeWorkSchema({
        client: item.client,
        summary: item.summary,
        slug: item.slug,
        image: item.hero ?? item.image,
      }),
    ],
  });

  if (item.layout === "dripmycard")
    return (
      <>
        <JsonLd data={ld} />
        <DmcCaseStudy next={next} />
      </>
    );
  return (
    <>
      <JsonLd data={ld} />
      <CaseStudyPage item={item} index={idx} next={next} />
    </>
  );
}
