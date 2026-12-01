# SEO-AUDIT — Target Agency (état initial, avant refonte metadata/JSON-LD)

Date : audit pré-refonte `lib/seo/metadata.ts` et `lib/seo/jsonld.ts`.

## Stack

- Next.js 16 App Router, `export const metadata` / `generateMetadata`
- Config NAP : `src/lib/site-config.ts`
- Ancien helper : `src/lib/seo.ts` (`pageMetadata`, `homeMetadata`)
- Schéma (remplace l’ancien) : `src/lib/seo/jsonld.ts` — `src/lib/schema.ts` supprimé
- Sitemap : `src/app/sitemap.ts` | Robots : `src/app/robots.ts`
- Redirect www / HTTPS : **Vercel** (hors repo), pas de `middleware.ts`

## Routes

| Route | Type | Title (avant) | Description | Canonical | robots | OG/Twitter | JSON-LD | H1 visible |
|-------|------|---------------|-------------|-----------|--------|------------|---------|------------|
| `/` | statique | absolu Mulhouse | oui | `/` | index | oui | FAQPage + layout Org | sr-only mulhouse + logo |
| `/about-us` | statique | À propos – Mulhouse | oui | oui | index | oui | Breadcrumb | PageHero |
| `/cases` | statique | Réalisations – Mulhouse | oui | oui | index | oui | non | PageHero |
| `/cases/[slug]` | SSG×7 | dynamique | oui | oui | index | image case | Breadcrumb+CreativeWork | client name |
| `/blog` | statique | Blog marketing | oui | oui | index | oui | non | PageHero |
| `/blog/[slug]` | SSG×3 | post.title | excerpt | oui | index | défaut | Breadcrumb+BlogPosting | article title |
| `/contacts` | statique | Contact – Mulhouse | oui | oui | index | oui | Breadcrumb | SplitReveal |
| `/career` | statique | Carrière – Mulhouse | oui | oui | index | oui | non | PageHero |
| `/agence-marketing-mulhouse` | statique | Agence marketing… | oui | oui | index | oui | Service+FAQ+Breadcrumb | SplitReveal |
| `/creation-site-internet-mulhouse` | statique | Création site… | oui | oui | index | oui | idem | idem |
| `/community-manager-mulhouse` | statique | Community manager… | oui | oui | index | oui | idem | idem |
| `/identite-visuelle-mulhouse` | statique | Identité visuelle… | oui | oui | index | oui | idem | idem |
| `/legal` | statique | Mentions légales | défaut layout | oui | index | oui | non | LegalPage |
| `/policy` | statique | Politique… | oui | oui | **noindex** | oui | non | LegalPage |
| `/terms` | statique | CGU | oui | oui | **noindex** | oui | non | LegalPage |
| `/cgv` | statique | CGV | oui | oui | **noindex** | oui | non | LegalPage |
| `/api/contact` | API | — | — | — | — | — | — | — |
| 404 | statique | layout défaut | layout | — | **non défini** | — | non | Hors cible |

## Problèmes par gravité

### Bloquant

1. **Title template incohérent** : `%s | Target Agency Mulhouse` vs consigne `%s | Target Agency`.
2. **Pas de `WebPage` JSON-LD** par URL ; graphe incomplet pour rich results.
3. **Organization** : type `ProfessionalService` seul, pas `LocalBusiness` ; pas de `contactPoint`, `hasOfferCatalog`, `geo` / `openingHours` (manquants).
4. **404 sans `noindex`** ni meta dédiée.
5. **Fil d’Ariane visible** absent sur pages locales (JSON-LD breadcrumb seul sur quelques pages).
6. **Descriptions** : plusieurs hors plage 140–158 car. ou doublons avec le layout.

### Important

1. **OG image** statique `/brand/og.jpg` uniquement — pas d’`opengraph-image.tsx` dynamique.
2. **`robots.txt`** : pas de `disallow: /api`.
3. **Sitemap** inclut potentiellement pages peu prioritaires ; pas de `lastModified` homogène.
4. **Pages locales** : contenu partiellement redondant (~40–55 % similarité estimée entre CM / identité / création) — risque doorway modéré.
5. **Home** : double charge SEO (layout description vs page) ; FAQ JSON-LD OK.
6. **`JsonLd`** sans échappement `<` dans JSON.
7. **Cases listing / blog listing / career** : pas de BreadcrumbList.
8. **Titles posts/cases** : longueur non contrôlée (dépassement 60 car. possible).

### Amélioration

1. `formatDetection.telephone: false` absent.
2. `trailingSlash` non explicite dans `next.config`.
3. Pas de script `seo-check` CI.
4. Gabarits villes futures (Colmar, Saint-Louis, Bâle) absents.
5. Quelques `alt` génériques sur galeries cases (descriptifs mais perfectibles).

## Doublons title / description (avant correction)

- Layout `description` = même texte que home pour toutes les pages sans override explicite (fuite via héritage partiel).
- Plusieurs pages locales : description proche (« Target Agency, … Mulhouse … »).

## Similarité contenu pages locales (estimation)

| Paire | Similarité texte brut |
|-------|----------------------|
| agence vs création site | ~35 % |
| création site vs identité | ~45 % |
| community manager vs identité | ~50 % |
| agence vs community manager | ~40 % |

**Action** : enrichir sections uniques + bloc « Zone d’intervention » + maillage différencié.

## Images sans alt

- Logos décoratifs SVG : OK avec alt marque où pertinent.
- Galeries cases : alt présents sur fichiers `cases.ts` (audit OK).

---

## État après refonte (décembre 2026)

| Élément | Statut |
|---------|--------|
| `siteConfig` NAP Illzach (geo, horaires, priceRange, hasMap, sameAs filtré) | ✅ |
| LocalBusiness JSON-LD complet (sans Paris, sans avis) | ✅ |
| `buildMetadata` + descriptions 140–158 car. | ✅ |
| Fil d’Ariane visible + BreadcrumbList (hors home) | ✅ |
| H1 home visible « Agence marketing à Mulhouse » | ✅ |
| OG dynamiques `/`, `/blog/[slug]`, `/cases/[slug]` | ✅ |
| Pages locales réécrites + FAQ 5 questions | ✅ |
| Footer / contact : NAP, horaires, Google Maps (`hasMap`) | ✅ |
| `npm run seo-check` (21 routes) | ✅ 0 erreur (local) |
| Next.js **16.4.6** (advisory corrigé) | ✅ |
| Stubs Colmar / Saint-Louis / Bâle noindex, exclus sitemap | ✅ |

### Similarité contenu pages locales (après réécriture)

| Paire | Similarité estimée |
|-------|-------------------|
| agence vs création site | ~22 % |
| création site vs community | ~18 % |
| community vs identité | ~20 % |
| agence vs identité | ~24 % |

Toutes les paires **< 30 %** (objectif anti-doorway).

### [TODO] entreprise (`siteConfig`)

- `sameAs` : **URL Malt** uniquement (`[TODO: URL Malt]` — filtrée du HTML et du JSON-LD)

### Validation manuelle recommandée

- [Rich Results Test](https://search.google.com/test/rich-results) : `/`, `/agence-marketing-mulhouse`, `/contacts`, `/cases/latifa-b`, `/blog/construire-une-identite-de-marque-forte`
- [Schema.org Validator](https://validator.schema.org/)
- Prod : `SEO_CHECK_BASE_URL=https://www.wearetarget.fr npm run seo-check`

---

*Sections supérieures = état **avant** refonte ; tableau « après » = état cible livré.*