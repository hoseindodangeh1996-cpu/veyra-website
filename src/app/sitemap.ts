import type { MetadataRoute } from "next";
import { publishedLocales } from "@/i18n/config";
import { serviceSlugs } from "@/content/services";
import { projects } from "@/content/projects";
import { absoluteUrl, languageAlternates, localePath } from "@/lib/seo";

/** Multilingual sitemap: one entry per published locale per page, with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...serviceSlugs.map((s) => ({ path: `/services/${s}`, priority: 0.9 })),
    { path: "/studio", priority: 0.8 },
    { path: "/work", priority: 0.7 },
    ...projects.map((p) => ({ path: `/work/${p.slug}`, priority: p.kind === "concept" ? 0.4 : 0.6 })),
    { path: "/about", priority: 0.6 },
    { path: "/contact", priority: 0.7 },
  ];
  return paths.flatMap(({ path, priority }) =>
    publishedLocales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
