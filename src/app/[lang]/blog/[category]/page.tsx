import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { isServiceSlug } from "@/content/services";
import { blogCategories, getAllPosts, getPostsByCategory } from "@/lib/blog";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, ButtonLink, CtaBand, SectionHeading } from "@/components/ui/primitives";
import { BlogNav } from "@/components/sections/blog-nav";
import { PostCard } from "@/components/sections/post-card";

// All valid categories are prerendered via generateStaticParams; unknown ones 404.
export const instant = false;

type Props = { params: Promise<{ lang: string; category: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => blogCategories.map((category) => ({ lang, category })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, category } = await params;
  if (!isLocale(lang) || !isServiceSlug(category)) return {};
  const d = await getDictionary(lang);
  const name = d.services[category].name;
  return buildMetadata({
    locale: lang,
    path: `/blog/${category}`,
    title: `${name} — ${d.nav.blog} | PIXORA`,
    description: `${d.services[category].short} ${d.meta.blog.description}`,
  });
}

export default async function BlogCategoryPage({ params }: Props) {
  const { lang, category } = await params;
  if (!isLocale(lang) || !isServiceSlug(category)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  const all = getAllPosts();
  const posts = getPostsByCategory(category);
  const name = d.services[category].name;
  const categories = blogCategories.map((slug) => ({ slug, name: d.services[slug].name, count: all.filter((p) => p.category === slug).length }));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: d.nav.home, href: href() },
          { name: d.nav.blog, href: href("/blog") },
          { name, href: href(`/blog/${category}`) },
        ])}
      />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-12">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.blog, href: href("/blog") }, { name }]} />
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading as="h1" size="xl" eyebrow={`${d.blog.categoryEyebrow} · ${name}`} title={name} intro={d.services[category].intro} />
            <ButtonLink href={href(`/services/${category}`)} variant="ghost">{d.common.learnMore}</ButtonLink>
          </div>
          <div className="mt-12">
            <BlogNav lang={lang} active={category} allLabel={d.blog.all} categories={categories} />
          </div>
          {lang !== "en" && <p className="mt-6 text-sm text-stone">{d.blog.englishOnly}</p>}
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x">
          {posts.length ? (
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} lang={lang} categoryName={name} minRead={d.blog.minRead} readLabel={d.blog.read} />
              ))}
            </div>
          ) : (
            <p className="text-paper/60">{d.blog.empty}</p>
          )}
        </div>
      </section>

      <CtaBand title={d.servicePage.ctaTitle} text={d.servicePage.ctaText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
