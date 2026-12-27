import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { isServiceSlug, serviceSlugs, type ServiceSlug } from "@/content/services";

/**
 * BLOG — one blog per service ("category").
 *
 * Add a post: create src/content/blog/<service-slug>/<post-slug>.md with:
 *   ---
 *   title: ...
 *   description: ...            (shown in lists and as the SEO description)
 *   date: 2026-12-27
 *   author: PIXORA team         (optional)
 *   ---
 *   Markdown body (## headings, lists, **bold**, links …)
 * Then push to GitHub: the site rebuilds and the post appears automatically.
 *
 * Posts are written in English for now; every language route shows them,
 * marked lang="en" so search engines and screen readers know.
 */

export type Post = {
  slug: string;
  category: ServiceSlug;
  title: string;
  description: string;
  date: string;
  author: string;
  minutes: number;
  html: string;
};

const ROOT = path.join(process.cwd(), "src", "content", "blog");

function parse(raw: string): { meta: Record<string, string>; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    meta[key] = value;
  }
  return { meta, body: m[2] };
}

let cache: Post[] | null = null;

export function getAllPosts(): Post[] {
  if (cache) return cache;
  const posts: Post[] = [];
  if (fs.existsSync(ROOT)) {
    for (const category of fs.readdirSync(ROOT)) {
      if (!isServiceSlug(category)) continue;
      const dir = path.join(ROOT, category);
      for (const file of fs.readdirSync(dir)) {
        if (!file.endsWith(".md")) continue;
        const { meta, body } = parse(fs.readFileSync(path.join(dir, file), "utf8"));
        const words = body.split(/\s+/).filter(Boolean).length;
        posts.push({
          slug: file.replace(/\.md$/, ""),
          category,
          title: meta.title ?? file,
          description: meta.description ?? "",
          date: meta.date ?? "",
          author: meta.author ?? "PIXORA",
          minutes: Math.max(1, Math.round(words / 220)),
          html: marked.parse(body, { async: false }) as string,
        });
      }
    }
  }
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  cache = posts;
  return posts;
}

export function getPostsByCategory(category: ServiceSlug) {
  return getAllPosts().filter((p) => p.category === category);
}

export function getPost(category: string, slug: string) {
  return getAllPosts().find((p) => p.category === category && p.slug === slug);
}

export const blogCategories: ServiceSlug[] = [...serviceSlugs];

export function formatDate(date: string, locale: string) {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(d);
}
