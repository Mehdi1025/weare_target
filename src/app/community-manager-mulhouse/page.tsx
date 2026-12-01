import { LocalSeoPage } from "@/components/seo/LocalSeoPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { communityFaq, communityManagerSections } from "@/content/local-seo";
import { breadcrumbSchema, faqPageSchema, jsonLdGraph, localServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community manager Mulhouse",
  description:
    "Community manager à Mulhouse : gestion Instagram, Facebook et TikTok, calendrier éditorial et abonnements Socle, Rythme, Traction.",
  path: "/community-manager-mulhouse",
});

export default function CommunityManagerMulhousePage() {
  const ld = jsonLdGraph(
    breadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Community manager Mulhouse", path: "/community-manager-mulhouse" },
    ]),
    localServiceSchema("Community management", "/community-manager-mulhouse"),
    faqPageSchema(communityFaq),
  );
  return (
    <>
      <JsonLd data={ld} />
      <LocalSeoPage
        indexN="M3"
        indexLabel="Social"
        h1="Community manager à Mulhouse"
        sections={communityManagerSections}
        faq={communityFaq}
      />
    </>
  );
}