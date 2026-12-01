import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Index } from "@/components/ui/Section";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";
import { seoCopy } from "@/lib/seo/copy";
import { localSeoNav } from "@/lib/site-config";

export const metadata: Metadata = buildMetadata({
  title: seoCopy.notFound.title,
  description: fitDescription(seoCopy.notFound.description),
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80dvh] flex-col justify-center pt-28">
      <Index n="404">Page introuvable</Index>
      <SplitReveal as="h1" by="char" className="display-xxl mt-8" text="Hors cible" accent />
      <p className="mt-8 max-w-md text-lg text-mute">
        Cette page n’existe pas ou a été déplacée. Revenons à l’essentiel.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <ButtonLink href="/" className="self-start">
          Retour à l’accueil
        </ButtonLink>
        <Link href="/about-us" className="label self-center text-mute hover:text-bone">
          Services
        </Link>
        <Link href="/contacts" className="label self-center text-mute hover:text-bone">
          Contact
        </Link>
      </div>
      <ul className="label mt-8 flex max-w-xl flex-wrap gap-x-4 gap-y-2 text-mute">
        {localSeoNav.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="hover:text-bone">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}