import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";
import { StoryArticle, chartAt } from "@/components/story/story-article";
import { CanvasChart } from "@/components/charts/canvas-chart";
import { HierarchyChart } from "@/components/charts/hierarchy-chart";
import { PersonalityChart } from "@/components/charts/personality-chart";
import { PrioritiesChart } from "@/components/charts/priorities-chart";
import { SessionsChart } from "@/components/charts/sessions-chart";
import { StatementChart } from "@/components/charts/statement-chart";
import { defineContent as story } from "@/content/stories/define";
import { WorkGallery } from "@/components/story/media-section";
import { storyMedia } from "@/content/stories/media";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: story.path, ...story.seo });
}

export default async function DefineStoryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = story.charts;
  const media = storyMedia.define;

  // Each chart sits a little differently, so the page does not repeat itself.
  return (
    <StoryArticle
      story={story}
      lang={lang}
      d={d}
      // "Define" in the visitor's language: the second stage of the brand-building orbit.
      stage={d.home.steps[1].title}
      hero={media.hero}
      inserts={{
        1: <WorkGallery media={media} />,
      }}
      tinted="canvas"
      charts={{
        plan: <SessionsChart chart={c.plan} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
        canvas: <CanvasChart chart={c.canvas} className={chartAt} />,
        statement: <StatementChart chart={c.statement} className={`${chartAt} lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3`} />,
        personality: <PersonalityChart chart={c.personality} className={`${chartAt} xl:col-span-10 xl:col-start-3`} />,
        hierarchy: <HierarchyChart chart={c.hierarchy} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
        priorities: <PrioritiesChart chart={c.priorities} className={`${chartAt} xl:col-span-10`} />,
      }}
    />
  );
}
