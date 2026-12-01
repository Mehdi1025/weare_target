import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { agenceMarketingMulhouseFaq, agenceMarketingMulhouseSections } from "@/content/local-seo";
import { buildPageGraph, faqPageSchema, serviceSchema } from "@/lib/seo/jsonld";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/agence-marketing-mulhouse";

export const metadata = buildMetadata({
  title: seoCopy.agence.title,
  description: fitDescription(seoCopy.agence.description),
  path,
});

export default function AgenceMarketingMulhousePage() {
  const ld = buildPageGraph({
    path,
    pageName: seoCopy.agence.h1,
    pageDescription: seoCopy.agence.description,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Agence marketing Mulhouse", path },
    ],
    extra: [serviceSchema("Agence marketing", path), faqPageSchema(agenceMarketingMulhouseFaq)],
  });
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M1"
        indexLabel="Mulhouse"
        h1={seoCopy.agence.h1}
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Agence marketing Mulhouse", href: path },
        ]}
        sections={agenceMarketingMulhouseSections}
        faq={agenceMarketingMulhouseFaq}
      />
    </>
  );
}