import Link from "next/link";
import { Index } from "@/components/ui/Section";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/ui/Reveal";
import { fadeUpBlur } from "@/lib/motion";
import { ContactCta } from "@/components/home/Sections";
import type { ReactNode } from "react";

export type LocalSection = {
  h: string;
  body: ReactNode[];
};

export function LocalSeoPage({
  indexN,
  indexLabel,
  h1,
  breadcrumbs,
  sections,
  faq,
}: {
  indexN: string;
  indexLabel: string;
  h1: string;
  breadcrumbs?: { name: string; href: string }[];
  sections: LocalSection[];
  faq?: { q: string; a: string }[];
}) {
  return (
    <>
      <section className="shell pb-16 pt-36 md:pt-48">
        {breadcrumbs && (
          <nav aria-label="Fil d'Ariane" className="label mb-6 flex flex-wrap gap-x-2 gap-y-1 text-mute">
            {breadcrumbs.map((b, i) => (
              <span key={b.href} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i < breadcrumbs.length - 1 ? (
                  <Link href={b.href} className="hover:text-bone">
                    {b.name}
                  </Link>
                ) : (
                  <span className="text-bone">{b.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <Index n={indexN}>{indexLabel}</Index>
        <SplitReveal as="h1" className="display-lg mt-8 max-w-[22ch]" text={h1} />
      </section>

      <Reveal variants={fadeUpBlur} delay={0.2} className="shell prose-target max-w-[70ch] pb-20">
        {sections.map((s, i) => (
          <div key={s.h}>
            <h2 className={i === 0 ? "mt-0!" : ""}>
              <span className="mr-3 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              {s.h}
            </h2>
            {s.body.map((node, j) => (
              <div key={j}>{typeof node === "string" ? <p>{node}</p> : node}</div>
            ))}
          </div>
        ))}

        {faq && faq.length > 0 && (
          <>
            <h2>
              <span className="mr-3 font-mono text-sm text-accent">FAQ</span>
              Questions fréquentes
            </h2>
            {faq.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </>
        )}
      </Reveal>

      <ContactCta />
    </>
  );
}