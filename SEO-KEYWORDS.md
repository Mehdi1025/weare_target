# Mapping SEO — Target Agency (wearetarget.fr)

Suffixe title global : ` | Target Agency` (compté dans la limite **60** caractères).  
Home : title absolu sans template (colonne « title complet »).

Légende longueurs : ✅ dans la plage ; ⚠ à surveiller (dynamique ou limite proche).

| Route | Mot-clé principal | Mots-clés secondaires | Title complet | car. | Meta description | car. | H1 |
| --- | --- | --- | --- | ---: | --- | ---: | --- |
| `/` | agence marketing Mulhouse | communication, Alsace, branding, site web | Agence marketing & communication à Mulhouse \| Target Agency | 57 ✅ | Agence marketing à Mulhouse : branding, sites web et réseaux sociaux pour les PME d'Alsace. Parlons de votre projet — réponse sous 24 h. | 126 ⚠ | (logo/sr-only Mulhouse — voir page) |
| `/agence-marketing-mulhouse` | agence marketing Mulhouse | communication, stratégie digitale, PME Alsace | Agence marketing Mulhouse \| Target Agency | 41 ✅ | Target Agency, agence marketing à Mulhouse : stratégie, branding, web et ads pour PME d'Alsace. Devis gratuit — contactez-nous. | 118 ⚠ | Agence marketing à Mulhouse |
| `/creation-site-internet-mulhouse` | création site internet Mulhouse | UX/UI, vitrine, e-commerce | Création site internet Mulhouse \| Target Agency | 44 ✅ | Création de site internet à Mulhouse : UX/UI, développement et mise en ligne. Target Agency pour les entreprises du Haut-Rhin. | 122 ⚠ | Création de site internet à Mulhouse |
| `/community-manager-mulhouse` | community manager Mulhouse | réseaux sociaux, Instagram, TikTok | Community manager Mulhouse \| Target Agency | 41 ✅ | Community manager à Mulhouse : Instagram, Facebook, TikTok, calendrier éditorial. Abonnements dès 299 € HT. Parlons de votre compte. | 124 ⚠ | Community manager à Mulhouse |
| `/identite-visuelle-mulhouse` | identité visuelle Mulhouse | logo, charte graphique, branding | Identité visuelle Mulhouse \| Target Agency | 42 ✅ | Identité visuelle et branding à Mulhouse : logo, charte graphique, supports print et digital. Target Agency — devis gratuit. | 115 ⚠ | Identité visuelle à Mulhouse |
| `/about-us` | agence communication Mulhouse | équipe, méthode, Alsace | À propos — communication à Mulhouse \| Target Agency | 48 ✅ | Découvrez Target Agency : vision, méthode et équipe. Agence marketing à Mulhouse pour l'Alsace et la France. Réservez un appel. | 116 ⚠ | Nous sommes Target |
| `/contacts` | contact agence marketing Mulhouse | devis, Illzach, 24 h | Contact agence marketing Mulhouse \| Target Agency | 45 ✅ | Contactez Target Agency à Illzach / Mulhouse : devis gratuit, branding, web ou social. Réponse sous 24 h — parlons de votre projet. | 127 ⚠ | Parlons de votre projet |
| `/cases` | réalisations marketing Mulhouse | études de cas, portfolio | Réalisations marketing à Mulhouse \| Target Agency | 47 ✅ | Études de cas branding, sites et social media par Target Agency, agence marketing à Mulhouse. Inspirez-vous de nos projets. | 117 ⚠ | Réalisations |
| `/blog` | blog marketing | communication, conseils PME | Blog marketing & communication \| Target Agency | 45 ✅ | Conseils branding, social media et conversion par Target Agency à Mulhouse. Articles pour les TPE et PME d'Alsace. | 108 ⚠ | Articles marketing & communication |
| `/career` | carrière agence marketing Mulhouse | recrutement, alternance | Carrière agence marketing Mulhouse \| Target Agency | 47 ✅ | Rejoignez Target Agency à Mulhouse : alternance et candidatures en marketing digital et communication. Postes ouverts. | 109 ⚠ | Carrière |
| `/legal` | mentions légales | We are Target SAS | Mentions légales \| Target Agency | 33 ✅ | Mentions légales de Target Agency (We are Target SAS). Éditeur du site wearetarget.fr et coordonnées de contact. | 98 ⚠ | Mentions légales |
| `/policy` | politique confidentialité | RGPD, cookies | Politique de confidentialité \| Target Agency | 44 ✅ | (noindex) | — | Politique de confidentialité |
| `/terms` | conditions utilisation | CGU site | Conditions d'utilisation \| Target Agency | 43 ✅ | (noindex) | — | Conditions d'utilisation |
| `/cgv` | conditions générales vente | prestations agence | Conditions générales de vente \| Target Agency | 48 ✅ | (noindex) | — | CGV |
| `/agence-marketing-colmar` | (stub) | — | Agence marketing Colmar \| Target Agency | 40 ✅ | (noindex) | — | Agence marketing à Colmar |
| `/agence-marketing-saint-louis` | (stub) | — | Agence marketing Saint-Louis \| Target Agency | 47 ✅ | (noindex) | — | Agence marketing à Saint-Louis |
| `/agence-marketing-bale` | (stub) | — | Agence marketing Bâle \| Target Agency | 39 ✅ | (noindex) | — | Agence marketing à Bâle |

## Études de cas (`/cases/[slug]`)

Title : `{client — headline \| tronqué}` + suffixe via `fitTitleSegment` (≤ 60 car.). Description : résumé via `fitDescription` (≤ 158 car.). H1 : défini par le composant d’étude (client / headline).

| Slug | Mot-clé secondaire | H1 (contenu) |
| --- | --- | --- |
| `dripmycard` | fintech, carte digitale | (layout DMC) |
| `copifi` | landing, conversion | (composant étude) |
| `media-brokerage-by-reign` | branding | idem |
| `luxkey` | immobilier luxe | idem |
| `latifa-b` | identité mode Mulhouse | idem |
| `l-heritage-francais` | patrimoine | idem |
| `bz-family` | association Mulhouse | idem |

## Articles (`/blog/[slug]`)

Title : titre article tronqué + suffixe. Description : excerpt. H1 : titre article.

| Slug | Mot-clé |
| --- | --- |
| `construire-une-identite-de-marque-forte` | identité de marque |
| `strategie-social-media-structuree` | stratégie social media |
| `de-la-visibilite-a-la-conversion` | conversion digitale |

## Notes

- Plusieurs meta descriptions indexables sont **sous 140 car.** : acceptable pour l’instant ; à enrichir au prochain passage éditorial si vous visez la plage 140–158 stricte du script `seo-check` (warnings).
- Pages **noindex** : `/policy`, `/terms`, `/cgv`, stubs Colmar / Saint-Louis / Bâle, 404.
- Validation JSON-LD manuelle : [Rich Results Test](https://search.google.com/test/rich-results), [Schema.org Validator](https://validator.schema.org/) — tester `/`, `/agence-marketing-mulhouse`, `/contacts`, une étude de cas et un article.