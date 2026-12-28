import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildMetadata } from "@/lib/seo";
import { StoryArticle, chartAt } from "@/components/story/story-article";
import { LogotestChart } from "@/components/charts/logotest-chart";
import { PaletteChart } from "@/components/charts/palette-chart";
import { ScorecardChart } from "@/components/charts/scorecard-chart";
import { SessionsChart } from "@/components/charts/sessions-chart";
import { SystemChart } from "@/components/charts/system-chart";
import { TypescaleChart } from "@/components/charts/typescale-chart";
import { designContent as story } from "@/content/stories/design";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: story.path, ...story.seo });
}

export default async function DesignStoryPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = story.charts;

  // Each chart sits a little differently, so the page does not repeat itself.
  return (
    <StoryArticle
      story={story}
      lang={lang}
      d={d}
      // "Design" in the visitor's language: the third stage of the brand-building orbit.
      stage={d.home.steps[2].title}
      tinted="directions"
      charts={{
        plan: <SessionsChart chart={c.plan} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
        directions: <ScorecardChart chart={c.directions} className={`${chartAt} xl:col-span-10 xl:col-start-3`} />,
        logotest: <LogotestChart chart={c.logotest} className={`${chartAt} lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3`} />,
        palette: <PaletteChart chart={c.palette} className={chartAt} />,
        typescale: <TypescaleChart chart={c.typescale} className={`${chartAt} xl:col-span-10`} />,
        system: <SystemChart chart={c.system} className={`${chartAt} xl:col-span-10 xl:col-start-2`} />,
      }}
    />
  );
}
