import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatDate, getAllPosts, getPost, getPostsByCategory } from "@/lib/blog";
import { blogPostingSchema, breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand } from "@/components/ui/primitives";
import { PostCard } from "@/components/sections/post-card";

// All posts are prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

type Props = { params: Promise<{ lang: string; category: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => getAllPosts().map((p) => ({ lang, category: p.category, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, category, slug } = await params;
  const post = getPost(category, slug);
  if (!isLocale(lang) || !post) return {};
  return buildMetadata({ locale: lang, path: `/blog/${category}/${slug}`, title: `${post.title} | PIXORA`, description: post.description });
}

export default async function BlogPostPage({ params }: Props) {
  const { lang, category, slug } = await params;
  const post = getPost(category, slug);
  if (!isLocale(lang) || !post) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  const name = d.services[post.category].name;
  const path = `/blog/${post.category}/${post.slug}`;
  const more = getPostsByCategory(post.category).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema({ locale: lang, path, title: post.title, description: post.description, date: post.date, author: post.author }),
          breadcrumbSchema([
            { name: d.nav.home, href: href() },
            { name: d.nav.blog, href: href("/blog") },
            { name, href: href(`/blog/${post.category}`) },
            { name: post.title, href: href(path) },
          ]),
        ]}
      />

      <article className="pt-[calc(var(--header-h)+4rem)] pb-24">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.blog, href: href("/blog") }, { name, href: href(`/blog/${post.category}`) }]} />
          <div className="mx-auto max-w-3xl" lang="en" dir="ltr">
            <Link href={href(`/blog/${post.category}`)} className="tag-bracket hover:!text-paper">{name}</Link>
            <h1 className="mt-5 font-display text-[length:clamp(2.2rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance">{post.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-paper/70">{post.description}</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line/15 py-4 text-xs uppercase tracking-[0.12em] text-stone">
              <span>{d.blog.by} {post.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              <span aria-hidden>·</span>
              <span>{post.minutes} {d.blog.minRead}</span>
            </p>
            <div className="prose-pixora mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

            <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line/15 pt-8">
              <Link href={href("/blog")} className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.12em] text-paper/60 hover:text-paper">
                <ArrowLeft className="size-4" aria-hidden /> {d.blog.back}
              </Link>
              <Link href={href(`/services/${post.category}`)} className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-paper">
                {name} <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-line/10 py-20">
          <div className="container-x">
            <h2 className="eyebrow mb-10">{d.blog.more}</h2>
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <PostCard key={p.slug} post={p} lang={lang} categoryName={name} minRead={d.blog.minRead} readLabel={d.blog.read} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title={d.servicePage.ctaTitle} text={d.servicePage.ctaText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
