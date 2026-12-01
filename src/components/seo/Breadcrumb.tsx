import Link from "next/link";

export type BreadcrumbItem = { name: string; href: string };

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="Fil d'Ariane" className="label mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-mute">
      {items.map((b, i) => (
        <span key={`${b.href}-${i}`} className="inline-flex items-center gap-2">
          {i > 0 && <span aria-hidden className="text-dim">/</span>}
          {i < items.length - 1 ? (
            <Link href={b.href} className="transition-colors hover:text-bone">
              {b.name}
            </Link>
          ) : (
            <span className="text-bone/90" aria-current="page">
              {b.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}