import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { agenceMarketingMulhouseFaq, agenceMarketingMulhouseSections } from "@/content/local-seo";
import { breadcrumbSchema, faqPageSchema, jsonLdGraph, localServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Agence marketing à Mulhouse",
  description:
    "Target Agency, agence marketing à Mulhouse : branding, web, social, ads et outils pour les entreprises d'Alsace. Un interlocuteur, des livrables concrets.",
  path: "/agence-marketing-mulhouse",
});

export default function AgenceMarketingMulhousePage() {
  const ld = jsonLdGraph(
    breadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Agence marketing Mulhouse", path: "/agence-marketing-mulhouse" },
    ]),
    localServiceSchema("Agence marketing", "/agence-marketing-mulhouse"),
    faqPageSchema(agenceMarketingMulhouseFaq),
  );
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M1"
        indexLabel="Mulhouse"
        h1="Agence marketing à Mulhouse"
        sections={agenceMarketingMulhouseSections}
        faq={agenceMarketingMulhouseFaq}
      />
    </>
  );
}