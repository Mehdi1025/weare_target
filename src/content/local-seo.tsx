import Link from "next/link";
import type { LocalSection } from "@/components/seo/LocalSeoPage";

/** Bloc zone d’intervention (NAP Illzach / Mulhouse) — réutilisé sur les pages locales */
export const localZoneSection: LocalSection = {
  h: "Zone d’intervention",
  body: [
    "Depuis notre bureau à Illzach, nous accompagnons les entreprises de l’agglomération mulhousienne et du Haut-Rhin — en présentiel ou à distance.",
    "Mulhouse, Illzach, Riedisheim, Rixheim, Kingersheim, Wittenheim, Saint-Louis, Colmar, Bâle (Suisse), et l’ensemble de la France lorsque le projet s’y prête.",
  ],
};

export const agenceMarketingMulhouseFaq = [
  {
    q: "Pourquoi choisir une agence marketing à Mulhouse plutôt qu’à Paris ?",
    a: "Vous gardez un interlocuteur proche du terrain alsacien, avec des rendez-vous possibles sur place, tout en bénéficiant d’une exécution digitale au niveau national. Nous accompagnons aussi des clients hors région.",
  },
  {
    q: "Quels types d’entreprises accompagnez-vous ?",
    a: "Commerces, indépendants, PME, associations et jeunes marques — de l’identité visuelle au site web, en passant par les réseaux sociaux, la publicité et les outils métiers.",
  },
  {
    q: "Combien de temps pour obtenir un devis ?",
    a: "Nous répondons sous 24 h après votre message sur le formulaire de contact ou par e-mail.",
  },
  {
    q: "Proposez-vous uniquement du présentiel ?",
    a: "Non. Rendez-vous à Mulhouse ou en visioconférence selon votre préférence.",
  },
];

export const agenceMarketingMulhouseSections: LocalSection[] = [
  {
    h: "Pourquoi une agence marketing locale à Mulhouse",
    body: [
      "Mulhouse est une ville d’entrepreneurs, d’artisans et de marques en croissance. Le besoin n’est pas un logo de plus : c’est une présence claire, cohérente et efficace — en boutique, sur le web et sur les réseaux.",
      "Target Agency est implantée à Mulhouse. Nous connaissons le tissu économique du Sud Alsace : commerces de centre-ville, PME industrielles, associations de quartier, créateurs indépendants. Pas de discours générique importé d’ailleurs : nous partons de votre réalité.",
      "Une agence de communication à Mulhouse vous évite les allers-retours inutiles : briefs en présentiel si besoin, compréhension du contexte local, et exécution qui respecte vos contraintes de temps et de budget. Le reste se fait aussi bien à distance, quand c’est plus efficace.",
      "Notre promesse tient en une ligne : votre image, notre cible. Pas de bla-bla, pas de promesses floues — des livrables, un calendrier, un interlocuteur.",
    ],
  },
  {
    h: "Nos services — un seul partenaire, de l’identité aux outils",
    body: [
      "Branding et identité visuelle, création de sites web, stratégie digitale et réseaux sociaux, acquisition publicitaire, production de contenus, CRM et automatisation : chaque brique est pensée pour tenir ensemble.",
      <>
        Découvrez aussi nos pages dédiées :{" "}
        <Link href="/identite-visuelle-mulhouse" className="text-accent hover:text-bone">
          identité visuelle à Mulhouse
        </Link>
        ,{" "}
        <Link href="/creation-site-internet-mulhouse" className="text-accent hover:text-bone">
          création de site internet
        </Link>{" "}
        et{" "}
        <Link href="/community-manager-mulhouse" className="text-accent hover:text-bone">
          community manager
        </Link>
        .
      </>,
    ],
  },
  {
    h: "Notre méthode en quatre étapes",
    body: [
      "01 — Découverte & analyse : nous plongeons dans votre marque, votre marché et vos objectifs pour identifier les vrais leviers de croissance.",
      "02 — Stratégie & créativité : une direction claire et une ligne créative qui vous démarque durablement.",
      "03 — Création & développement : identité, site web, contenus, outils — livrés prêts à l’emploi.",
      "04 — Lancement & croissance : campagnes pilotées et process automatisés pour transformer la visibilité en résultats.",
    ],
  },
  {
    h: "Réalisations proches de chez vous",
    body: [
      <>
        <Link href="/cases/latifa-b" className="text-accent hover:text-bone">
          Latifa B.
        </Link>{" "}
        — identité visuelle et direction artistique pour une marque de mode à Mulhouse et Sausheim.
      </>,
      <>
        <Link href="/cases/bz-family" className="text-accent hover:text-bone">
          Bz Family
        </Link>{" "}
        — site web et outils pour une association de Bourtzwiller, dans l’agglomération mulhousienne.
      </>,
      <>
        Voir toutes nos{" "}
        <Link href="/cases" className="text-accent hover:text-bone">
          réalisations
        </Link>
        .
      </>,
    ],
  },
  localZoneSection,
  {
    h: "Nous contacter",
    body: [
      <>
        Un projet à lancer ?{" "}
        <Link href="/contacts" className="text-accent hover:text-bone">
          Parlons-en
        </Link>{" "}
        — réponse sous 24 h.
      </>,
    ],
  },
];

export const creationSiteSections: LocalSection[] = [
  {
    h: "Pourquoi un site sur mesure à Mulhouse",
    body: [
      "Un site vitrine ou une boutique en ligne, c’est souvent le premier rendez-vous entre votre marque et un client. Il doit charger vite, rassurer et proposer une action claire — surtout sur mobile.",
      "Nous concevons des expériences digitales modernes pour les entreprises d’Alsace : design responsive, parcours lisible, technique solide.",
    ],
  },
  {
    h: "Ce que nous livrons",
    body: [
      "Conception UX/UI personnalisée, design moderne, optimisation de l’expérience utilisateur, mise en ligne et suivi : le livrable est un site prêt à convertir, pas une maquette oubliée dans un dossier.",
      "Nous travaillons avec les stacks adaptées au projet — vitrine Next.js, Shopify pour l’e-commerce, ou outil métier sur mesure quand la situation l’exige.",
      "Chaque page répond à une intention : rassurer, expliquer, convertir. Le mobile est traité en priorité, car c’est souvent le premier contact avec votre marque.",
    ],
  },
  {
    h: "Méthode",
    body: [
      "Découverte de vos objectifs, stratégie de contenu et d’architecture, création et développement, puis lancement avec les bons outils de suivi.",
    ],
  },
  {
    h: "Exemples",
    body: [
      <>
        Site associatif{" "}
        <Link href="/cases/bz-family" className="text-accent hover:text-bone">
          Bz Family
        </Link>{" "}
        ; landing{" "}
        <Link href="/cases/copifi" className="text-accent hover:text-bone">
          CopiFi
        </Link>
        . Retour à l’
        <Link href="/agence-marketing-mulhouse" className="text-accent hover:text-bone">
          agence marketing à Mulhouse
        </Link>
        .
      </>,
    ],
  },
  localZoneSection,
  {
    h: "Autres pages locales",
    body: [
      <>
        <Link href="/identite-visuelle-mulhouse" className="text-accent hover:text-bone">
          Identité visuelle
        </Link>
        ,{" "}
        <Link href="/community-manager-mulhouse" className="text-accent hover:text-bone">
          community manager
        </Link>{" "}
        et{" "}
        <Link href="/contacts" className="text-accent hover:text-bone">
          contact
        </Link>
        .
      </>,
    ],
  },
];

export const communityManagerSections: LocalSection[] = [
  {
    h: "Community manager à Mulhouse : régularité et image de marque",
    body: [
      "Publier « quand on a le temps » ne construit rien. Nous structurons votre présence Instagram, Facebook et TikTok avec un calendrier éditorial, des formats adaptés et un ton cohérent.",
    ],
  },
  {
    h: "Nos abonnements réseaux sociaux",
    body: [
      "Socle — 299 € HT / mois (358,80 € TTC) : Instagram + Facebook, 13 publications / mois, calendrier éditorial, kit d’identité offert.",
      "Rythme — 449 € HT / mois (538,80 € TTC) : plus de reels et modération des commentaires.",
      "Traction — 699 € HT / mois (838,80 € TTC) : ajout TikTok, 22 publications, reporting mensuel.",
      "Sites, identité, publicité et outils : sur devis selon votre projet.",
    ],
  },
  {
    h: "Pour qui",
    body: [
      "Commerces, restaurants, indépendants et PME de Mulhouse et du Haut-Rhin qui veulent une présence régulière sans recruter en interne.",
      <>
        Voir l’
        <Link href="/agence-marketing-mulhouse" className="text-accent hover:text-bone">
          agence marketing à Mulhouse
        </Link>{" "}
        et nos{" "}
        <Link href="/cases" className="text-accent hover:text-bone">
          réalisations
        </Link>
        .
      </>,
    ],
  },
  localZoneSection,
  {
    h: "Voir aussi",
    body: [
      <>
        <Link href="/creation-site-internet-mulhouse" className="text-accent hover:text-bone">
          Création de site
        </Link>
        ,{" "}
        <Link href="/identite-visuelle-mulhouse" className="text-accent hover:text-bone">
          identité visuelle
        </Link>
        ,{" "}
        <Link href="/cases" className="text-accent hover:text-bone">
          réalisations
        </Link>
        .
      </>,
    ],
  },
];

export const identiteVisuelleSections: LocalSection[] = [
  {
    h: "Identité visuelle à Mulhouse : une marque reconnaissable",
    body: [
      "Logo, palette, typographies, charte graphique : nous construisons un système visuel que vos clients retiennent — sur l’enseigne, le site, les réseaux et les supports print.",
    ],
  },
  {
    h: "Livrable",
    body: [
      "Une identité complète, prête à l’emploi : logo, univers graphique, règles de déclinaison et supports de communication cohérents.",
    ],
  },
  {
    h: "Références locales",
    body: [
      <>
        <Link href="/cases/latifa-b" className="text-accent hover:text-bone">
          Latifa B.
        </Link>{" "}
        — monogramme, charte bordeaux et crème, direction artistique pour une boutique de mode.
      </>,
      <>
        Page pilier :{" "}
        <Link href="/agence-marketing-mulhouse" className="text-accent hover:text-bone">
          agence marketing Mulhouse
        </Link>
        .
      </>,
    ],
  },
  localZoneSection,
  {
    h: "Aller plus loin",
    body: [
      <>
        <Link href="/community-manager-mulhouse" className="text-accent hover:text-bone">
          Community manager
        </Link>
        ,{" "}
        <Link href="/creation-site-internet-mulhouse" className="text-accent hover:text-bone">
          création de site
        </Link>
        ,{" "}
        <Link href="/contacts" className="text-accent hover:text-bone">
          devis gratuit
        </Link>
        .
      </>,
    ],
  },
];

export const creationSiteFaq = [
  {
    q: "Proposez-vous Shopify et sites vitrines ?",
    a: "Oui. Nous adaptons la technologie au projet : vitrine, landing, e-commerce ou plateforme métier.",
  },
  {
    q: "Quel délai pour un site ?",
    a: "Comptez en général 4 à 8 semaines pour un site sur mesure, selon le périmètre convenu dès le départ.",
  },
];

export const communityFaq = [
  {
    q: "Gérez-vous la modération ?",
    a: "À partir de l’abonnement Rythme, nous modérons commentaires et messages sur Instagram et Facebook.",
  },
  {
    q: "Le kit d’identité est-il vraiment inclus ?",
    a: "Oui sur les trois abonnements réseaux sociaux (valeur indiquée sur le site : 490 €).",
  },
];

export const identiteFaq = [
  {
    q: "Travaillez-vous sur une marque déjà existante ?",
    a: "Oui : refonte, extension ou nouveaux supports en respectant ou en faisant évoluer l’identité actuelle.",
  },
];