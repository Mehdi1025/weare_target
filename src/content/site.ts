import { localSeoNav, siteConfig } from "@/lib/site-config";

export const site = {
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  tagline: siteConfig.tagline,
  description: siteConfig.description,
  url: siteConfig.url,
  locale: siteConfig.locale,
  contact: {
    phone: siteConfig.phone,
    phoneHref: `tel:${siteConfig.phoneE164}`,
    email: siteConfig.email,
    location: siteConfig.locationLabel,
    hours: siteConfig.officeHoursLabel,
    booking: siteConfig.booking,
  },
  video: {
    youtubeId: "QH5hihlXjmw",
    url: "https://www.youtube.com/watch?v=QH5hihlXjmw",
    duration: "1:42",
  },
  founder: siteConfig.founder,
} as const;

export { localSeoNav };

export const mainNav = [
  { label: "Accueil", href: "/" },
  { label: "Réalisations", href: "/cases" },
  { label: "Articles", href: "/blog" },
  { label: "À propos", href: "/about-us" },
  { label: "Carrière", href: "/career" },
  { label: "Nous contacter", href: "/contacts" },
] as const;

export const legalNav = [
  { label: "Politique de confidentialité", href: "/policy" },
  { label: "Mentions légales", href: "/legal" },
  { label: "Conditions d’utilisation", href: "/terms" },
  { label: "Conditions générales de vente", href: "/cgv" },
] as const;

export type SocialIcon = "instagram" | "tiktok" | "linkedin" | "facebook" | "x" | "youtube";

export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "Instagram", href: "https://www.instagram.com/wearetarget_agency", icon: "instagram" },
  { label: "TikTok", href: "https://www.tiktok.com/@wearetarget_agency", icon: "tiktok" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/we-are-target", icon: "linkedin" },
];

/** Outils maîtrisés par l'équipe */
export const tools = [
  "Figma",
  "Framer",
  "Shopify",
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Google Analytics",
  "Semrush",
  "Notion",
  "ChatGPT",
  "Claude",
  "React",
  "Next.js",
  "Laravel",
  "Meta Ads",
  "Google Ads",
] as const;

export const manifesto = [
  "Pas de jargon. Juste des résultats.",
  "La clarté prime sur la complexité",
  "Les résultats avant les promesses",
  "Conçu pour la réalité du terrain",
  "Des stratégies qui tiennent dans la durée",
] as const;