import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";
import { StoryArticle, chartAt } from "@/components/story/story-article";
import { AssetsChart } from "@/components/charts/assets-chart";
import { CalendarChart } from "@/components/charts/calendar-chart";
import { FormatsChart } from "@/components/charts/formats-chart";
import { PillarsChart } from "@/components/charts/pillars-chart";
import { PipelineChart } from "@/components/charts/pipeline-chart";
import { ShootdayChart } from "@/components/charts/shootday-chart";
import { produceContent as story } from "@/content/stories/produce";
import { Comparison, Videos, WorkGallery } from "@/components/story/media-section";
import { storyMedia } from "@/content/stories/media";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: story.path, ...story.seo });
}

export default async function ProduceStoryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = story.charts;
  const media = storyMedia.produce;

  // Each chart sits a little differently, so the page does not repeat itself.
  return (
    <StoryArticle
      story={story}
      lang={lang}
      d={d}
      // "Produce" in the visitor's language: the fourth stage of the brand-building orbit.
      stage={d.home.steps[3].title}
      hero={media.hero}
      inserts={{
        0: <WorkGallery media={media} to={6} />,
        3: <WorkGallery media={media} from={6} />,
        4: <Videos data={media.videos!} />,
        // after "Edit, approve, publish"
        6: <Comparison data={media.beforeAfter!} />,
      }}
      tinted="assets"
      charts={{
        pillars: <PillarsChart chart={c.pillars} className={`${chartAt} xl:col-span-10 xl:col-start-3`} />,
        assets: <AssetsChart chart={c.assets} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
        shootday: <ShootdayChart chart={c.shootday} className={`${chartAt} lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3`} />,
        formats: <FormatsChart chart={c.formats} className={`${chartAt} xl:col-span-10`} />,
        calendar: <CalendarChart chart={c.calendar} className={chartAt} />,
        pipeline: <PipelineChart chart={c.pipeline} className={chartAt} />,
      }}
    />
  );
}
