import { site, socials } from "@/content/site";
import { mapsProfileUrl, officeAddressShort } from "@/lib/site-config";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageGraph } from "@/lib/seo/jsonld";
import { seoCopy } from "@/lib/seo/copy";
import { buildMetadata, fitDescription } from "@/lib/seo/metadata";
import { Index } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { fadeUpBlur } from "@/lib/motion";
import { Social } from "@/components/ui/Icons";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildMetadata({
  title: seoCopy.contacts.title,
  description: fitDescription(seoCopy.contacts.description),
  path: "/contacts",
});

export default function ContactPage() {
  const ld = buildPageGraph({
    path: "/contacts",
    pageName: seoCopy.contacts.title,
    pageDescription: seoCopy.contacts.description,
    breadcrumbs: [
      { name: "Accueil", path: "/" },
      { name: "Contact", path: "/contacts" },
    ],
  });
  const rows = [
    { k: "Téléphone", v: site.contact.phone, href: site.contact.phoneHref },
    { k: "Email", v: site.contact.email, href: `mailto:${site.contact.email}` },
    { k: "Bureau", v: officeAddressShort() },
    { k: "Horaires", v: site.contact.hours },
    { k: "Zone", v: site.contact.location },
  ];
  const crumbs = [
    { name: "Accueil", href: "/" },
    { name: "Contact", href: "/contacts" },
  ];
  return (
    <section className="shell pb-24 pt-36 md:pt-48">
      <JsonLd data={ld} />
      <Breadcrumb items={crumbs} />
      <Index n="14">Nous contacter</Index>
      <SplitReveal as="h1" by="char" className="display-xl mt-8" text={"Parlons de votre\nprojet"} accent />

      <div className="mt-20 grid gap-16 lg:grid-cols-12">
        <Reveal as="aside" variants={fadeUpBlur} delay={0.3} className="lg:col-span-4">
          <p className="text-lg leading-relaxed text-mute">
            Décrivez votre besoin — nous vous répondons sous 24 h avec une première orientation.
          </p>
          <dl className="mt-10 border-t hairline">
            {rows.map((r) => (
              <div key={r.k} className="border-b hairline py-5">
                <dt className="label">{r.k}</dt>
                <dd className="mt-2 text-xl">
                  {r.href ? (
                    <a href={r.href} className="hover:text-accent">
                      {r.v}
                    </a>
                  ) : (
                    r.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-mute">
            <a href={mapsProfileUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              Voir sur Google Maps
            </a>
          </p>
          <Magnetic className="mt-8">
            <a
              href={site.contact.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-bone py-2 pl-5 pr-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.08em] text-ink transition-colors duration-500 hover:bg-accent"
            >
              Réserver un appel découverte
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-bone">↗</span>
            </a>
          </Magnetic>
          <p className="mt-3 text-sm text-mute">20 minutes, sans engagement, pour voir si on est faits pour travailler ensemble.</p>
          <ul className="mt-8 flex gap-3">
            {socials.map((s) => (
              <li key={s.icon}>
                <Magnetic strength={0.5}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border hairline text-mute transition-colors hover:border-accent hover:text-accent"
                >
                  <Social icon={s.icon} />
                </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.45} className="lg:col-span-8">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
