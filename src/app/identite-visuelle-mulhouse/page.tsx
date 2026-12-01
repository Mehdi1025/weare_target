import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { identiteFaq, identiteVisuelleSections } from "@/content/local-seo";
import { buildPageGraph, faqPageSchema, serviceSchema } from "@/lib/seo/jsonld";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/identite-visuelle-mulhouse";

export const metadata = buildMetadata({
  title: seoCopy.identite.title,
  description: fitDescription(seoCopy.identite.description),
  path,
});

export default function IdentiteVisuelleMulhousePage() {
  const ld = buildPageGraph({
    path,
    pageName: seoCopy.identite.h1,
    pageDescription: seoCopy.identite.description,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Identité visuelle", path },
    ],
    extra: [serviceSchema("Identité visuelle", path), faqPageSchema(identiteFaq)],
  });
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M4"
        indexLabel="Branding"
        h1={seoCopy.identite.h1}
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Identité visuelle Mulhouse", href: path },
        ]}
        sections={identiteVisuelleSections}
        faq={identiteFaq}
      />
    </>
  );
}