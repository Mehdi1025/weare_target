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

## État après refonte (session courante)

| Élément | Statut |
|---------|--------|
| `buildMetadata` sur toutes les routes | ✅ |
| JSON-LD via `buildPageGraph` + layout global | ✅ |
| `SEO-KEYWORDS.md` | ✅ |
| `scripts/seo-check.ts` (`npm run seo-check`) | ✅ |
| Sitemap sans noindex | ✅ (legal indexable ; policy/terms/cgv exclus) |
| Robots `disallow: /admin, /api` | ✅ |
| Stubs Colmar / Saint-Louis / Bâle (noindex) | ✅ |
| Bloc « Zone d’intervention » pages locales | ✅ |
| Canonique www + HTTPS | Vercel (hors repo) |
| `next build` | Compile OK ; advisory sécurité Next.js 16.4.3 |

### [TODO] entreprise (`siteConfig`)

- `geo.latitude` / `geo.longitude`
- `openingHours` / `openingHoursStructured`
- `priceRange`
- `sameAs` (Google Business, LinkedIn entreprise, Malt…) — filtré si `[TODO]`

### Validation manuelle recommandée

- Rich Results Test / Schema.org : `/`, `/agence-marketing-mulhouse`, `/contacts`, `/cases/latifa-b`, `/blog/construire-une-identite-de-marque-forte`
- `SEO_CHECK_BASE_URL=https://www.wearetarget.fr npm run seo-check` après déploiement

---

*Sections supérieures = état **avant** refonte ; tableau « après » = état cible livré.*