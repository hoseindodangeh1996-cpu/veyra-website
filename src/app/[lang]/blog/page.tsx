import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { blogCategories, getAllPosts } from "@/lib/blog";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand, SectionHeading } from "@/components/ui/primitives";
import { BlogNav } from "@/components/sections/blog-nav";
import { PostCard } from "@/components/sections/post-card";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "/blog", ...d.meta.blog });
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  const posts = getAllPosts();
  const categories = blogCategories.map((slug) => ({ slug, name: d.services[slug].name, count: posts.filter((p) => p.category === slug).length }));

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.blog, href: href("/blog") }])} />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-12">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.blog }]} />
          <SectionHeading as="h1" size="xl" eyebrow={d.blog.eyebrow} title={d.blog.title} intro={d.blog.intro} />
          <div className="mt-12">
            <BlogNav lang={lang} active="all" allLabel={d.blog.all} categories={categories} />
          </div>
          {lang !== "en" && <p className="mt-6 text-sm text-stone">{d.blog.englishOnly}</p>}
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={`${post.category}/${post.slug}`} post={post} lang={lang} categoryName={d.services[post.category].name} minRead={d.blog.minRead} readLabel={d.blog.read} />
          ))}
        </div>
      </section>

      <CtaBand title={d.home.contactTitle} text={d.home.contactText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
