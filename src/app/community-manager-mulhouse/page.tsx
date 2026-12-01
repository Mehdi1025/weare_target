import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { communityFaq, communityManagerSections } from "@/content/local-seo";
import { buildPageGraph, faqPageSchema, serviceSchema } from "@/lib/seo/jsonld";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/community-manager-mulhouse";

export const metadata = buildMetadata({
  title: seoCopy.community.title,
  description: fitDescription(seoCopy.community.description),
  path,
});

export default function CommunityManagerMulhousePage() {
  const ld = buildPageGraph({
    path,
    pageName: seoCopy.community.h1,
    pageDescription: seoCopy.community.description,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Community manager", path },
    ],
    extra: [serviceSchema("Community management", path), faqPageSchema(communityFaq)],
  });
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M3"
        indexLabel="Social"
        h1={seoCopy.community.h1}
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Community manager Mulhouse", href: path },
        ]}
        sections={communityManagerSections}
        faq={communityFaq}
      />
    </>
  );
}