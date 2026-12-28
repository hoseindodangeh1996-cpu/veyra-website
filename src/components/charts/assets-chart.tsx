import { ChartFigure, step } from "./frame";
import { pillarStyle } from "./pillar-styles";
import type { AssetsChart as Data } from "@/content/stories/produce";

/** One square per asset: plain for a photo, with a play triangle for a video. */
function Tiles({ photos, videos, tone }: { photos: number; videos: number; tone: string }) {
  return (
    <span aria-hidden className="flex flex-wrap gap-1.5">
      {Array.from({ length: photos + videos }, (_, i) => (
        <span key={i} className={`grid size-7 place-items-center rounded-sm ${tone}`}>
          {i >= photos && (
            <svg viewBox="0 0 10 10" className="size-3" fill="currentColor"><path d="M2 1l7 4-7 4z" /></svg>
          )}
        </span>
      ))}
    </span>
  );
}

export function AssetsChart({ chart, className }: { chart: Data; className?: string }) {
  const { labels, totals } = chart;
  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={null}
      legend={
        <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <span className="flex items-center gap-2">
            <Tiles photos={1} videos={0} tone="bg-stone" />
            {labels.photos}: <strong className="font-semibold tabular-nums">{totals.photos}</strong>
          </span>
          <span className="flex items-center gap-2">
            <Tiles photos={0} videos={1} tone="bg-stone text-ivory" />
            {labels.videos}: <strong className="font-semibold tabular-nums">{totals.videos}</strong>
          </span>
          <span>
            {labels.total}: <strong className="font-display text-xl font-semibold tabular-nums">{totals.photos + totals.videos}</strong>
          </span>
        </p>
      }
    >
      <ul aria-label={chart.alt}>
        {chart.setups.map((s, i) => (
          <li key={s.label} className="draw-fade grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-line/10 py-4 first:pt-0 lg:grid-cols-[1fr_1.2fr_17rem_3rem]" style={step(i * 2)}>
            <p className={`font-display text-lg ${s.label === chart.highlight ? "font-semibold" : "font-medium"}`}>{s.label}</p>
            <p className="col-start-2 row-start-1 text-end font-display text-2xl font-semibold tabular-nums lg:col-start-4">
              {s.photos + s.videos}
            </p>
            <p className="col-span-2 text-sm text-stone lg:col-span-1 lg:col-start-2 lg:row-start-1">{s.shots.join(" · ")}</p>
            <div className="col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-1">
              <Tiles photos={s.photos} videos={s.videos} tone={pillarStyle[s.pillar]} />
              <span className="sr-only">{`${s.photos} ${labels.photos}, ${s.videos} ${labels.videos}`}</span>
            </div>
          </li>
        ))}
      </ul>
    </ChartFigure>
  );
}
