import { LocalCityStubPage } from "@/components/seo/LocalCityStubPage";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";

const path = "/agence-marketing-colmar";

export const metadata = buildMetadata({
  title: seoCopy.agenceColmar.title,
  description: fitDescription(seoCopy.agenceColmar.description),
  path,
  noindex: true,
});

export default function AgenceMarketingColmarPage() {
  return (
    <LocalCityStubPage
      indexN="C1"
      indexLabel="Colmar"
      h1={seoCopy.agenceColmar.h1}
      cityLabel="Colmar"
    />
  );
}