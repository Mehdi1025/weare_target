import { LocalCityStubPage } from "@/components/seo/LocalCityStubPage";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/agence-marketing-bale";

export const metadata = buildMetadata({
  title: seoCopy.agenceBale.title,
  description: fitDescription(seoCopy.agenceBale.description),
  path,
  noindex: true,
});

export default function AgenceMarketingBalePage() {
  return (
    <LocalCityStubPage
      indexN="B1"
      indexLabel="Bâle"
      h1={seoCopy.agenceBale.h1}
      cityLabel="Bâle"
    />
  );
}