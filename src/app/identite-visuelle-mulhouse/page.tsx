import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { identiteFaq, identiteVisuelleSections } from "@/content/local-seo";
import { breadcrumbSchema, faqPageSchema, jsonLdGraph, localServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Identité visuelle Mulhouse",
  description:
    "Identité visuelle et branding à Mulhouse : logo, charte graphique et supports pour marques et commerces du Haut-Rhin.",
  path: "/identite-visuelle-mulhouse",
});

export default function IdentiteVisuelleMulhousePage() {
  const ld = jsonLdGraph(
    breadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Identité visuelle Mulhouse", path: "/identite-visuelle-mulhouse" },
    ]),
    localServiceSchema("Identité visuelle", "/identite-visuelle-mulhouse"),
    faqPageSchema(identiteFaq),
  );
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M4"
        indexLabel="Branding"
        h1="Identité visuelle à Mulhouse"
        sections={identiteVisuelleSections}
        faq={identiteFaq}
      />
    </>
  );
}