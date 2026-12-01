import { LocalCityStubPage } from "@/components/seo/LocalCityStubPage";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/agence-marketing-saint-louis";

export const metadata = buildMetadata({
  title: seoCopy.agenceSaintLouis.title,
  description: fitDescription(seoCopy.agenceSaintLouis.description),
  path,
  noindex: true,
});

export default function AgenceMarketingSaintLouisPage() {
  return (
    <LocalCityStubPage
      indexN="S1"
      indexLabel="Saint-Louis"
      h1={seoCopy.agenceSaintLouis.h1}
      cityLabel="Saint-Louis"
    />
  );
}