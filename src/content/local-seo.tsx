import Link from "next/link";
import type { LocalSection } from "@/components/seo/LocalSeoPage";

const zoneCities =
  "Mulhouse, Illzach, Riedisheim, Rixheim, Kingersheim, Wittenheim, Saint-Louis, Colmar, Bâle (Suisse), et la France entière à distance.";

export const agenceMarketingMulhouseFaq = [
  {
    q: "En quoi votre agence marketing à Mulhouse diffère d’un prestataire national ?",
    a: "Vous gardez un interlocuteur qui connaît le tissu économique alsacien, avec rendez-vous possibles à Illzach, tout en bénéficiant d’outils et d’exécutions au niveau national.",
  },
  {
    q: "Pouvez-vous prendre en charge identité, site, social et publicité en même temps ?",
    a: "Oui : nous construisons une feuille de route unique. Chaque prestation est pensée pour renforcer les autres — pas des silos livrés en parallèle.",
  },
  {
    q: "Travaillez-vous uniquement avec des entreprises de Mulhouse ?",
    a: "Non. Nous sommes basés à Illzach, mais accompagnons des clients dans tout le Haut-Rhin, en Alsace, en France et en Suisse selon le projet.",
  },
  {
    q: "Quel est le premier pas pour lancer un projet ?",
    a: "Envoyez-nous un message via le formulaire de contact : nous revenons sous 24 h avec une première orientation et, si besoin, un créneau d’échange.",
  },
  {
    q: "Proposez-vous des forfaits ou uniquement du sur mesure ?",
    a: "Les abonnements community manager sont forfaitisés (à partir de 299 € HT/mois). Branding, sites, publicité et outils métier sont chiffrés sur devis après cadrage.",
  },
];

export const agenceMarketingMulhouseSections: LocalSection[] = [
  {
    h: "Une agence marketing ancrée à Mulhouse et Illzach",
    body: [
      "L’agglomération mulhousienne réunit industriels, commerces de proximité, associations et créateurs qui doivent être visibles sans diluer leur message. Target Agency est implantée au Centre d’Affaires Ulysse, à Illzach : assez proche pour un café projet, assez structurée pour piloter des campagnes à l’échelle nationale.",
      "Nous ne vendons pas une liste de prestations déconnectées : stratégie de marque, identité, site, contenus, réseaux, acquisition et outils sont articulés autour d’un même objectif — transformer votre visibilité en contacts qualifiés.",
    ],
  },
  {
    h: "Prestations complémentaires",
    body: [
      "Chaque page ci-dessous détaille une facette de notre travail. Elles partagent le même NAP et le même interlocuteur, pour éviter les ruptures entre logo, site et animation des réseaux.",
      <>
        <Link href="/identite-visuelle-mulhouse" className="text-accent hover:text-bone">
          Identité visuelle à Mulhouse
        </Link>
        {" · "}
        <Link href="/creation-site-internet-mulhouse" className="text-accent hover:text-bone">
          Création de site internet
        </Link>
        {" · "}
        <Link href="/community-manager-mulhouse" className="text-accent hover:text-bone">
          Community manager
        </Link>
        {" · "}
        <Link href="/about-us" className="text-accent hover:text-bone">
          Notre approche
        </Link>
      </>,
    ],
  },
  {
    h: "Pilotage : de la découverte à la croissance",
    body: [
      "Découverte & analyse — nous auditons votre marque, vos concurrents locaux ou nationaux et les canaux déjà en place.",
      "Stratégie & créativité — une promesse claire, un territoire de marque et un plan de production réaliste.",
      "Production — identité, site, contenus, paramétrage publicitaire et automatisations livrés prêts à l’emploi.",
      "Suivi — reporting, optimisations et itérations pour faire monter la qualité des leads, pas seulement le volume de vues.",
    ],
  },
  {
    h: "Références proches de notre zone",
    body: [
      <>
        <Link href="/cases/latifa-b" className="text-accent hover:text-bone">
          Latifa B.
        </Link>{" "}
        — direction artistique et univers visuel pour une marque de mode à Mulhouse.
      </>,
      <>
        <Link href="/cases/bz-family" className="text-accent hover:text-bone">
          Bz Family
        </Link>{" "}
        — site et outils pour une association de l’agglomération mulhousienne.
      </>,
      <>
        Voir le détail sur{" "}
        <Link href="/cases" className="text-accent hover:text-bone">
          nos réalisations
        </Link>{" "}
        ou demander un devis via{" "}
        <Link href="/contacts" className="text-accent hover:text-bone">
          contact
        </Link>
        .
      </>,
    ],
  },
  {
    h: "Zone d’intervention",
    body: [
      "Rendez-vous au bureau d’Illzach ou en visio : nous couvrons le Sud Alsace et au-delà.",
      zoneCities,
    ],
  },
];

export const creationSiteFaq = [
  {
    q: "Travaillez-vous en Next.js, Shopify ou WordPress ?",
    a: "Nous choisissons la stack selon le besoin : vitrine Next.js pour la performance, Shopify pour l’e-commerce, ou développement sur mesure quand le métier l’exige.",
  },
  {
    q: "Le site sera-t-il optimisé pour le référencement local à Mulhouse ?",
    a: "Oui : structure sémantique, métadonnées, performance mobile et contenus pensés pour vos requêtes locales font partie du livrable de base.",
  },
  {
    q: "Proposez-vous la rédaction des textes ?",
    a: "Nous pouvons rédiger ou relire vos contenus pour garder un ton aligné avec votre marque et vos objectifs de conversion.",
  },
  {
    q: "Quel délai pour un site vitrine sur mesure ?",
    a: "Comptez en général quatre à huit semaines entre le cadrage validé et la mise en ligne, selon le nombre de pages et les intégrations.",
  },
  {
    q: "Assurez-vous la maintenance après lancement ?",
    a: "Nous proposons un accompagnement post-lancement (mises à jour, évolutions, SEO technique) sur devis ou forfait selon le périmètre.",
  },
];

export const creationSiteSections: LocalSection[] = [
  {
    h: "Un site internet pensé pour convertir, pas seulement pour « exister »",
    body: [
      "À Mulhouse comme ailleurs, la majorité des premiers contacts passent par le mobile. Nous concevons des parcours courts : message clair dès l’écran d’accueil, preuves de confiance, appel à l’action visible sans scroller indéfiniment.",
      "L’objectif n’est pas un effet wow éphémère : c’est un actif commercial qui charge vite, se référence correctement et reste maintenable.",
    ],
  },
  {
    h: "Livrables techniques et éditoriaux",
    body: [
      "Architecture de contenu, maquettes UX/UI responsive, intégration, formulaires, mesure (analytics), accessibilité de base et formation à la prise en main.",
      "Chaque template répond à une intention : rassurer, expliquer, convaincre, convertir. Les visuels proviennent de votre identité ou de shootings produits si le projet le prévoit.",
    ],
  },
  {
    h: "Processus de création en cinq temps",
    body: [
      "01 — Cadrage : objectifs, publics, fonctionnalités indispensables vs souhaitables.",
      "02 — Architecture & wireframes : priorité au mobile et aux parcours les plus rentables.",
      "03 — Design UI & prototypage : charte respectée, composants réutilisables.",
      "04 — Développement & intégrations : CMS ou stack sur mesure, tests multi-navigateurs.",
      "05 — Mise en ligne & suivi : déploiement, Search Console, correctifs post-launch.",
    ],
  },
  {
    h: "Projets web récents",
    body: [
      <>
        <Link href="/cases/copifi" className="text-accent hover:text-bone">
          CopiFi
        </Link>{" "}
        — landing orientée conversion, lisible et rapide.
      </>,
      <>
        <Link href="/cases/dripmycard" className="text-accent hover:text-bone">
          DripMyCard
        </Link>{" "}
        — vitrine produit avec parcours de prise de contact clarifié.
      </>,
      <>
        Besoin d’une vue d’ensemble ?{" "}
        <Link href="/agence-marketing-mulhouse" className="text-accent hover:text-bone">
          Agence marketing Mulhouse
        </Link>
        ,{" "}
        <Link href="/identite-visuelle-mulhouse" className="text-accent hover:text-bone">
          identité visuelle
        </Link>
        ,{" "}
        <Link href="/community-manager-mulhouse" className="text-accent hover:text-bone">
          community manager
        </Link>
        .
      </>,
    ],
  },
  {
    h: "Zone d’intervention",
    body: [
      "Ateliers en présentiel à Illzach ou workshops en visio : nous livrons des sites pour des équipes situées dans tout le Haut-Rhin.",
      zoneCities,
    ],
  },
];

export const communityFaq = [
  {
    q: "Quels réseaux couvrent vos abonnements community manager ?",
    a: "Socle et Rythme incluent Instagram et Facebook ; Traction ajoute TikTok. Nous adaptons les formats (carrousel, reel, story) au réseau et à votre offre.",
  },
  {
    q: "Qui rédige et publie les contenus ?",
    a: "Notre équipe prépare le calendrier, les visuels et les légendes. Vous validez en amont ; nous gérons la programmation et le suivi des performances.",
  },
  {
    q: "À partir de quel forfait gérez-vous les commentaires ?",
    a: "La modération des commentaires et messages est incluse à partir de l’abonnement Rythme (449 € HT/mois).",
  },
  {
    q: "Le kit d’identité offert comprend quoi ?",
    a: "Sur les trois abonnements, nous inclons un kit visuel cohérent (modèles, couleurs, typographies) pour uniformiser vos publications — valeur affichée 490 €.",
  },
  {
    q: "Peut-on coupler le community management et la publicité Meta ?",
    a: "Oui. Nous pilotons souvent contenus organiques et campagnes payantes ensemble pour renforcer la portée sur Mulhouse, l’Alsace ou un ciblage national.",
  },
];

export const communityManagerSections: LocalSection[] = [
  {
    h: "Community manager : transformer les réseaux en rendez-vous réguliers",
    body: [
      "Pour une boutique, un restaurant ou une PME de Mulhouse, l’enjeu n’est pas de « poster plus », mais de publier avec une ligne éditoriale lisible : qui vous êtes, ce que vous proposez, pourquoi vous faire confiance.",
      "Nous construisons un rythme tenable — calendrier, production, validation — pour que vos comptes restent vivants même quand vous êtes sur le terrain.",
    ],
  },
  {
    h: "Formats, ligne éditoriale et reporting",
    body: [
      "Reels, carrousels pédagogiques, coulisses, offres du moment : les formats sont choisis selon votre audience et votre capacité de production.",
      "Chaque mois, vous savez ce qui part en ligne, pourquoi, et ce qui a généré portée ou interactions. L’abonnement Traction ajoute un reporting mensuel détaillé.",
    ],
  },
  {
    h: "Abonnements (HT / mois)",
    body: [
      "Socle — 299 € (13 posts/mois, Instagram + Facebook, kit d’identité offert).",
      "Rythme — 449 € (davantage de reels, modération commentaires).",
      "Traction — 699 € (ajout TikTok, 22 publications, reporting avancé).",
      "Branding, site web ou ads : sur devis — voir la page agence ou le formulaire contact.",
    ],
  },
  {
    h: "Exemple de direction visuelle",
    body: [
      <>
        L’univers couleurs et typographies de{" "}
        <Link href="/cases/latifa-b" className="text-accent hover:text-bone">
          Latifa B.
        </Link>{" "}
        montre comment une identité forte alimente ensuite les réseaux sans dénaturation.
      </>,
      <>
        <Link href="/creation-site-internet-mulhouse" className="text-accent hover:text-bone">
          Création de site
        </Link>
        ,{" "}
        <Link href="/contacts" className="text-accent hover:text-bone">
          devis community
        </Link>
        ,{" "}
        <Link href="/cases" className="text-accent hover:text-bone">
          réalisations
        </Link>
        .
      </>,
    ],
  },
  {
    h: "Zone d’intervention",
    body: [
      "Prises de vue possibles en Haut-Rhin ; production et community management assurés depuis Illzach pour toute l’agglomération.",
      zoneCities,
    ],
  },
];

export const identiteFaq = [
  {
    q: "Quels livrables composent une identité visuelle complète ?",
    a: "Logo et déclinaisons, palette, typographies, règles d’usage, templates réseaux et supports print essentiels — le tout documenté dans une charte exploitable par vos équipes.",
  },
  {
    q: "Peut-on faire évoluer une identité existante plutôt qu’une refonte totale ?",
    a: "Oui. Nous auditons ce qui fonctionne, ce qui vieillit et ce qui manque, puis proposons une évolution maîtrisée pour ne pas perdre la reconnaissance acquise.",
  },
  {
    q: "Incluez-vous la direction artistique photo ou vidéo ?",
    a: "Nous pouvons produire ou art-diriger des shootings selon le projet, en coordination avec votre site ou vos campagnes.",
  },
  {
    q: "Comment se déroule un atelier de positionnement ?",
    a: "Session(s) d’échange à Illzach ou en visio : valeur, cible, concurrence, promesse. Nous en faisons une base écrite avant d’entrer dans la création graphique.",
  },
  {
    q: "L’identité est-elle livrée pour le web et l’impression ?",
    a: "Oui : fichiers adaptés aux écrans, aux impressions offset/numerique et aux réseaux (ratios, fichiers sources, nomenclature claire).",
  },
];

export const identiteVisuelleSections: LocalSection[] = [
  {
    h: "Identité visuelle : donner une silhouette à votre marque à Mulhouse",
    body: [
      "Dans une ville commerçante comme Mulhouse, les marques se croisent vite. Une identité nette — logo mémorable, couleurs tenues, typographies distinctives — évite de ressembler à « encore une agrégation de tendances Pinterest ».",
      "Nous construisons un système : pas uniquement un logo isolé, mais une grammaire visuelle que vos équipes peuvent appliquer sur l’enseigne, le site, les réseaux et les documents internes.",
    ],
  },
  {
    h: "Atelier, concepts et charte graphique",
    body: [
      "Atelier de cadrage, explorations formelles, sélection orientée par des critères objectifs (lisibilité, déclinabilité, différenciation locale ou nationale).",
      "La charte documente couleurs, espacements, cohabitation logo/texte, interdits et exemples réels — pour que la marque tienne, même sans nous à chaque fichier.",
    ],
  },
  {
    h: "Du print au digital",
    body: [
      "Cartes, enseignes, menus, affiches, interfaces web, templates Instagram : chaque support suit les mêmes règles. Nous préparons des fichiers prêts pour imprimeurs et développeurs.",
    ],
  },
  {
    h: "Références branding",
    body: [
      <>
        <Link href="/cases/latifa-b" className="text-accent hover:text-bone">
          Latifa B.
        </Link>{" "}
        — monogramme, palette bordeaux & crème, direction pour une marque mode.
      </>,
      <>
        <Link href="/cases/l-heritage-francais" className="text-accent hover:text-bone">
          L&apos;Héritage Français
        </Link>{" "}
        — univers premium et déclinaisons print.
      </>,
      <>
        Lancer aussi un site ?{" "}
        <Link href="/creation-site-internet-mulhouse" className="text-accent hover:text-bone">
          Création de site internet
        </Link>
        . Animation des réseaux :{" "}
        <Link href="/community-manager-mulhouse" className="text-accent hover:text-bone">
          community manager
        </Link>
        .
      </>,
    ],
  },
  {
    h: "Zone d’intervention",
    body: [
      "Livraison des chartes et ateliers à Illzach ou en visio ; déclinaisons pour des marques situées dans tout le Grand Est.",
      zoneCities,
    ],
  },
];