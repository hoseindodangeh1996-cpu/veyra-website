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
import { StoryFeature } from "@/components/story/story-feature";
import { developStory } from "@/content/stories/develop";
import { defineContent } from "@/content/stories/define";
import { designContent } from "@/content/stories/design";
import { produceContent } from "@/content/stories/produce";
import { discoverContent } from "@/content/stories/discover";
import { growStory } from "@/content/stories/grow";
import { asset } from "@/lib/asset";
import { storyMedia } from "@/content/stories/media";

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

      <section className="pb-20">
        <div className="container-x">
          <StoryFeature header={discoverContent.header} image={{ src: asset("/work/discover/media/g2.webp"), alt: storyMedia.discover.gallery.items.find((i) => i.src.endsWith("/g2.webp"))?.alt ?? discoverContent.header.title, position: "center 28%" }} href={href(discoverContent.path)} readLabel={d.blog.read} />
          <StoryFeature header={defineContent.header} image={{ src: asset("/work/define/media/g3.webp"), alt: storyMedia.define.gallery.items.find((i) => i.src.endsWith("/g3.webp"))?.alt ?? defineContent.header.title, position: "center 22%" }} href={href(defineContent.path)} readLabel={d.blog.read} />
          <StoryFeature header={designContent.header} image={{ src: asset("/work/design/media/hero.webp"), alt: storyMedia.design.gallery.items.find((i) => i.src.endsWith("/hero.webp"))?.alt ?? designContent.header.title, position: "center 41%" }} href={href(designContent.path)} readLabel={d.blog.read} note="We design logos and full brand identities" />
          <StoryFeature header={produceContent.header} image={{ src: asset("/work/produce/media/g5.webp"), alt: storyMedia.produce.gallery.items.find((i) => i.src.endsWith("/g5.webp"))?.alt ?? produceContent.header.title, position: "center 4%" }} href={href(produceContent.path)} readLabel={d.blog.read} />
          <StoryFeature header={developStory.header} image={developStory.lead.desktop} href={href(developStory.path)} readLabel={d.blog.read} />
          <StoryFeature header={growStory.header} image={{ src: asset("/work/grow/media/g3.webp"), alt: storyMedia.grow.gallery.items.find((i) => i.src.endsWith("/g3.webp"))?.alt ?? growStory.header.title, position: "center 62%" }} href={href(growStory.path)} readLabel={d.blog.read} />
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
