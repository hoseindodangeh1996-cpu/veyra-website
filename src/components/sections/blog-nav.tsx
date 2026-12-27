import Link from "next/link";
import type { ServiceSlug } from "@/content/services";

/** Category switcher for the blog: "All" plus one blog per service. */
export function BlogNav({
  lang,
  active,
  allLabel,
  categories,
}: {
  lang: string;
  active: ServiceSlug | "all";
  allLabel: string;
  categories: { slug: ServiceSlug; name: string; count: number }[];
}) {
  const item = (href: string, label: string, isActive: boolean, count?: number) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
          isActive ? "border-paper bg-paper text-ink" : "border-line/15 text-paper/75 hover:border-paper hover:text-paper"
        }`}
      >
        {label}
        {count !== undefined && <span className={`text-xs tabular-nums ${isActive ? "text-ink/60" : "text-stone"}`}>{count}</span>}
      </Link>
    </li>
  );
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {item(`/${lang}/blog`, allLabel, active === "all")}
        {categories.map((c) => item(`/${lang}/blog/${c.slug}`, c.name, active === c.slug, c.count))}
      </ul>
    </nav>
  );
}
