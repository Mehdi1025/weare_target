import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { creationSiteFaq, creationSiteSections } from "@/content/local-seo";
import { buildPageGraph, faqPageSchema, serviceSchema } from "@/lib/seo/jsonld";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/creation-site-internet-mulhouse";

export const metadata = buildMetadata({
  title: seoCopy.creationSite.title,
  description: fitDescription(seoCopy.creationSite.description),
  path,
});

export default function CreationSiteMulhousePage() {
  const ld = buildPageGraph({
    path,
    pageName: seoCopy.creationSite.h1,
    pageDescription: seoCopy.creationSite.description,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Création site internet", path },
    ],
    extra: [serviceSchema("Création de site internet", path), faqPageSchema(creationSiteFaq)],
  });
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M2"
        indexLabel="Web"
        h1={seoCopy.creationSite.h1}
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Création site internet Mulhouse", href: path },
        ]}
        sections={creationSiteSections}
        faq={creationSiteFaq}
      />
    </>
  );
}