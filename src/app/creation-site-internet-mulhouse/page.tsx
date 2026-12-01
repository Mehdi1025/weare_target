import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { creationSiteFaq, creationSiteSections } from "@/content/local-seo";
import { breadcrumbSchema, faqPageSchema, jsonLdGraph, localServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Création de site internet Mulhouse",
  description:
    "Création de site internet à Mulhouse : UX/UI, développement et mise en ligne pour PME et commerces du Haut-Rhin. Target Agency.",
  path: "/creation-site-internet-mulhouse",
});

export default function CreationSiteMulhousePage() {
  const ld = jsonLdGraph(
    breadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Création site internet Mulhouse", path: "/creation-site-internet-mulhouse" },
    ]),
    localServiceSchema("Création de site internet", "/creation-site-internet-mulhouse"),
    faqPageSchema(creationSiteFaq),
  );
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M2"
        indexLabel="Web"
        h1="Création de site internet à Mulhouse"
        sections={creationSiteSections}
        faq={creationSiteFaq}
      />
    </>
  );
}