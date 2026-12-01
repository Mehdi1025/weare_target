import { featuredCase, otherCases } from "@/content/cases";
import { FeaturedCaseCard } from "@/components/cases/FeaturedCaseCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageGraph } from "@/lib/seo/jsonld";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { CaseCard } from "@/components/cases/CaseCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ContactCta } from "@/components/home/Sections";

export const metadata = buildMetadata({
  title: seoCopy.cases.title,
  description: fitDescription(seoCopy.cases.description),
  path: "/cases",
});

export default function CasesPage() {
  const ld = buildPageGraph({
    path: "/cases",
    pageName: seoCopy.cases.title,
    pageDescription: seoCopy.cases.description,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Réalisations", path: "/cases" },
    ],
  });
  return (
    <>
      <JsonLd data={ld} />
      <PageHero
        n="04"
        label="Réalisations"
        title={seoCopy.cases.h1}
        breadcrumbs={[
          { name: "Accueil", href: "/" },
          { name: "Réalisations", href: "/cases" },
        ]}
        intro="Une sélection de collaborations qui reflètent notre exigence, notre créativité et notre manière de concevoir des marques qui se démarquent."
      />
      {featuredCase && (
        <section className="shell pb-20">
          <FeaturedCaseCard item={featuredCase} />
        </section>
      )}
      <section className="shell pb-24">
        <Stagger stagger={0.15} className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {otherCases.map((c, i) => (
            <StaggerItem key={c.slug} className={i % 2 === 1 ? "md:mt-28" : ""}>
              <CaseCard item={c} index={i + 1} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
      <ContactCta />
    </>
  );
}
