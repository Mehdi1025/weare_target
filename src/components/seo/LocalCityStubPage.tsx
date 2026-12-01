import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Index } from "@/components/ui/Section";
import { SplitReveal } from "@/components/motion/SplitReveal";

type Props = {
  indexN: string;
  indexLabel: string;
  h1: string;
  cityLabel: string;
};

/** Gabarit noindex pour futures pages locales — contenu éditorial à compléter avant indexation */
export function LocalCityStubPage({ indexN, indexLabel, h1, cityLabel }: Props) {
  return (
    <section className="shell pb-24 pt-28 md:pt-36">
      <Index n={indexN}>{indexLabel}</Index>
      <SplitReveal as="h1" by="word" className="display-xl mt-8 max-w-4xl" text={h1} />
      <p className="mt-8 max-w-2xl text-lg text-mute">
        Cette page est en cours de rédaction. Notre équipe basée à Illzach / Mulhouse accompagne déjà des
        entreprises à {cityLabel} et dans le Grand Est — en présentiel ou à distance.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href="/agence-marketing-mulhouse">Agence marketing Mulhouse</ButtonLink>
        <Link href="/contacts" className="label self-center text-mute hover:text-bone">
          Contact
        </Link>
      </div>
    </section>
  );
}