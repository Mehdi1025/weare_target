/**
 * Vérifie le HTML servi pour chaque URL indexable du sitemap.
 *
 * Usage (après `npm run build && npm run start`) :
 *   SEO_CHECK_BASE_URL=http://localhost:3000 npx tsx scripts/seo-check.ts
 *
 * En production :
 *   SEO_CHECK_BASE_URL=https://www.wearetarget.fr npx tsx scripts/seo-check.ts
 */

import { cases } from "../src/content/cases";
import { posts } from "../src/content/posts";

const BASE = (process.env.SEO_CHECK_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const MAX_TITLE = 60;
const DESC_MIN = 140;
const DESC_MAX = 158;
const SUFFIX = " | Target Agency";

const indexableRoutes = [
  "/",
  "/about-us",
  "/cases",
  "/blog",
  "/career",
  "/contacts",
  "/legal",
  "/agence-marketing-mulhouse",
  "/creation-site-internet-mulhouse",
  "/community-manager-mulhouse",
  "/identite-visuelle-mulhouse",
  ...cases.map((c) => `/cases/${c.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
];

type CheckResult = { url: string; errors: string[]; warnings: string[] };

function titleFromHtml(html: string): string | null {
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return m?.[1] ? decodeTitle(m[1].trim()) : null;
}

function decodeMeta(htmlEntity: string): string {
  return htmlEntity
    .replace(/&#x27;/gi, "'")
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function metaDescription(html: string): string | null {
  const m = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  if (m) return decodeMeta(m[1]);
  const m2 = html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  return m2?.[1] ? decodeMeta(m2[1].trim()) : null;
}

function decodeTitle(raw: string): string {
  return decodeMeta(raw);
}

function canonical(html: string): string | null {
  const m = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  if (m) return m[1];
  const m2 = html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  return m2?.[1]?.trim() ?? null;
}

function countH1(html: string): number {
  return (html.match(/<h1[\s>]/gi) ?? []).length;
}

function hasOgImage(html: string): boolean {
  return /property=["']og:image["']/i.test(html) || /name=["']twitter:image["']/i.test(html);
}

function jsonLdBlocks(html: string): string[] {
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const out: string[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out.push(m[1].trim());
  return out;
}

async function checkRoute(path: string): Promise<CheckResult> {
  const url = path === "/" ? `${BASE}/` : `${BASE}${path}`;
  const errors: string[] = [];
  const warnings: string[] = [];

  let html: string;
  try {
    const res = await fetch(url, { headers: { Accept: "text/html" } });
    if (!res.ok) errors.push(`HTTP ${res.status}`);
    html = await res.text();
  } catch (e) {
    return { url, errors: [`Fetch failed: ${e}`], warnings };
  }

  if (/\[TODO/i.test(html)) errors.push("Chaîne [TODO] présente dans le HTML");

  const title = titleFromHtml(html);
  if (!title) errors.push("Balise <title> absente");
  else if (title.length > MAX_TITLE) errors.push(`Title trop long (${title.length} > ${MAX_TITLE})`);

  const desc = metaDescription(html);
  if (!desc) errors.push("Meta description absente");
  else {
    if (desc.length < DESC_MIN) warnings.push(`Description courte (${desc.length} < ${DESC_MIN})`);
    if (desc.length > DESC_MAX) errors.push(`Description trop longue (${desc.length} > ${DESC_MAX})`);
  }

  const can = canonical(html);
  if (!can) errors.push("Canonical absent");
  else if (!can.startsWith("http")) errors.push(`Canonical non absolu: ${can}`);

  const h1n = countH1(html);
  if (h1n !== 1) errors.push(`Nombre de <h1>: ${h1n} (attendu 1)`);

  if (!hasOgImage(html)) warnings.push("OG / Twitter image non détectée");

  const blocks = jsonLdBlocks(html);
  if (blocks.length === 0) warnings.push("Aucun JSON-LD");
  for (const block of blocks) {
    try {
      JSON.parse(block);
    } catch {
      errors.push("JSON-LD invalide (parse JSON)");
    }
  }

  return { url, errors, warnings };
}

async function main() {
  console.log(`SEO check — ${BASE}\n`);
  let fail = 0;
  for (const path of indexableRoutes) {
    const r = await checkRoute(path);
    const status = r.errors.length ? "FAIL" : r.warnings.length ? "WARN" : "OK";
    console.log(`${status} ${r.url}`);
    for (const e of r.errors) console.log(`  ✗ ${e}`);
    for (const w of r.warnings) console.log(`  ⚠ ${w}`);
    if (r.errors.length) fail++;
  }
  console.log(`\n${indexableRoutes.length} routes — ${fail} échec(s)`);
  if (fail > 0) process.exit(1);
}

main();