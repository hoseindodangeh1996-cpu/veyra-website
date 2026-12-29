import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";
import { StoryArticle, chartAt } from "@/components/story/story-article";
import { ChannelsChart } from "@/components/charts/channels-chart";
import { DirectionsChart } from "@/components/charts/directions-chart";
import { FunnelChart } from "@/components/charts/funnel-chart";
import { OrdersChart } from "@/components/charts/orders-chart";
import { RoadmapChart } from "@/components/charts/roadmap-chart";
import { SwotChart } from "@/components/charts/swot-chart";
import { growStory as story } from "@/content/stories/grow";
import { WorkGallery } from "@/components/story/media-section";
import { storyMedia } from "@/content/stories/media";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: story.path, ...story.seo });
}

export default async function GrowStoryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = story.charts;
  const media = storyMedia.grow;

  // Each chart sits a little differently, so the page does not repeat itself.
  return (
    <StoryArticle
      story={story}
      lang={lang}
      d={d}
      // "Grow" in the visitor's language: the last stage of the brand-building orbit.
      stage={d.home.steps[5].title}
      hero={media.hero}
      inserts={{
        1: <WorkGallery media={media} />,
      }}
      tinted="channels"
      charts={{
        swot: <SwotChart chart={c.swot} className={`${chartAt} xl:col-span-10 xl:col-start-3`} />,
        roadmap: <RoadmapChart chart={c.roadmap} className={chartAt} />,
        funnel: <FunnelChart chart={c.funnel} className={`${chartAt} xl:col-span-10`} />,
        directions: <DirectionsChart chart={c.directions} className={`${chartAt} lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3`} />,
        channels: <ChannelsChart chart={c.channels} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
        orders: <OrdersChart chart={c.orders} className={`${chartAt} xl:col-span-10`} />,
      }}
    />
  );
}
