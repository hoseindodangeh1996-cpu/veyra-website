import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";
import { StoryArticle, chartAt } from "@/components/story/story-article";
import { CompetitorsChart } from "@/components/charts/competitors-chart";
import { JourneyChart } from "@/components/charts/journey-chart";
import { PersonasChart } from "@/components/charts/personas-chart";
import { PlanChart } from "@/components/charts/plan-chart";
import { PositioningChart } from "@/components/charts/positioning-chart";
import { ReasonsChart } from "@/components/charts/reasons-chart";
import { discoverContent as story } from "@/content/stories/discover";
import { WorkGallery } from "@/components/story/media-section";
import { storyMedia } from "@/content/stories/media";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: story.path, ...story.seo });
}

export default async function DiscoverStoryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = story.charts;
  const media = storyMedia.discover;

  // Each chart sits a little differently, so the page does not repeat itself.
  return (
    <StoryArticle
      story={story}
      lang={lang}
      d={d}
      // "Discover" in the visitor's language: the first stage of the brand-building orbit.
      stage={d.home.steps[0].title}
      hero={media.hero}
      inserts={{
        1: <WorkGallery media={media} />,
      }}
      tinted="journey"
      charts={{
        plan: <PlanChart chart={c.plan} className={chartAt} />,
        reasons: <ReasonsChart chart={c.reasons} className={`${chartAt} lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3`} />,
        personas: <PersonasChart chart={c.personas} className={`${chartAt} xl:col-span-10 xl:col-start-3`} />,
        journey: <JourneyChart chart={c.journey} className={chartAt} />,
        competitors: <CompetitorsChart chart={c.competitors} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
        positioning: <PositioningChart chart={c.positioning} className={`${chartAt} lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3`} />,
      }}
    />
  );
}
