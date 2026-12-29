import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatDate } from "@/lib/blog";
import { blogPostingSchema, breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/primitives";
import { StoryHeader } from "@/components/story/story-header";
import { StoryLead } from "@/components/story/story-lead";
import { StoryFacts } from "@/components/story/story-facts";
import { StoryChapter } from "@/components/story/story-chapter";
import { FloorPlanDemo } from "@/components/story/floor-plan-demo";
import { StoryScreens } from "@/components/story/story-screens";
import { StoryShowcase } from "@/components/story/story-showcase";
import { ProductMosaic } from "@/components/story/product-mosaic";
import { WorkGallery } from "@/components/story/media-section";
import { storyMedia } from "@/content/stories/media";
import { developStory as story } from "@/content/stories/develop";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: story.path, ...story.seo });
}

export default async function DevelopStoryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  // "Develop" in the visitor's language: the fifth stage of the brand-building orbit.
  const stage = d.home.steps[4].title;

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema({ locale: lang, path: story.path, title: story.header.title, description: story.seo.description, date: story.meta.date, author: story.meta.author }),
          breadcrumbSchema([
            { name: d.nav.home, href: href() },
            { name: d.nav.blog, href: href("/blog") },
            { name: stage, href: href(story.path) },
          ]),
        ]}
      />

      <article>
        <StoryHeader
          hero={storyMedia.develop.hero}
          header={story.header}
          breadcrumbs={<Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.blog, href: href("/blog") }, { name: stage }]} />}
          meta={
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line/15 py-4 text-xs uppercase tracking-[0.12em] text-stone">
              <span>{d.blog.by} {story.meta.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={story.meta.date}>{formatDate(story.meta.date, lang)}</time>
              <span aria-hidden>·</span>
              <span>{story.meta.minutes} {d.blog.minRead}</span>
            </p>
          }
        />
        <div lang="en" dir="ltr">
          <StoryLead lead={story.lead} />
          <StoryFacts facts={story.facts} />
          <StoryChapter chapter={story.chapter} />
          <WorkGallery media={storyMedia.develop} />
          <FloorPlanDemo plan={story.floorPlan} />
          <StoryScreens screens={story.screens} />
          <StoryShowcase showcase={story.showcase} href={href(story.showcase.link.path)} d={d} />
          <ProductMosaic mosaic={story.mosaic} href={href} />
        </div>
      </article>
    </>
  );
}
