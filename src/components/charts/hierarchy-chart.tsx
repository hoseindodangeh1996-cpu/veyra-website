import { ChartFigure, step } from "./frame";
import type { HierarchyChart as Data } from "@/content/stories/define";

const label = "caption-mono uppercase";

/** Message pyramid: one main message, three supports, proof under each. A single indented column on phones. */
export function HierarchyChart({ chart, className }: { chart: Data; className?: string }) {
  const { labels } = chart;
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <div role="group" aria-label={chart.alt}>
        <div className="draw-fade mx-auto rounded bg-forest px-6 py-6 text-center text-ivory lg:w-3/5" style={step(0)}>
          <p className={`${label} text-gold`}>{labels.main}</p>
          <p className="mt-2 font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-balance">{chart.main}</p>
        </div>
        <span aria-hidden className="mx-auto hidden h-7 w-px bg-line/30 lg:block" />
        {/* the bar joining the three branches */}
        <span aria-hidden className="draw-x mx-auto hidden h-px w-2/3 !origin-center bg-line/30 lg:block" style={step(1)} />

        <ul className="ms-4 border-s border-line/30 lg:ms-0 lg:grid lg:grid-cols-3 lg:border-0">
          {chart.supports.map((s, i) => (
            <li key={s.message} className="draw-fade relative flex flex-col pt-5 ps-5 lg:px-2 lg:pt-0" style={step(i * 2 + 2)}>
              <span aria-hidden className="absolute start-0 top-14 h-px w-5 bg-line/30 lg:hidden" />
              <span aria-hidden className="mx-auto hidden h-6 w-px bg-line/30 lg:block" />
              <div className="rounded border border-line/15 border-t-[3px] border-t-[var(--color-logo-ring)] p-4 lg:flex-1 lg:text-center">
                <p className={`${label} text-stone`}>{labels.support}</p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug">{s.message}</p>
              </div>
              <span aria-hidden className="mx-auto block h-3 w-px bg-line/30" />
              <div className="rounded bg-paper/[0.06] p-4 lg:min-h-28 lg:text-center">
                <p className={`${label} text-stone`}>{labels.proof}</p>
                <p className="mt-1 text-[0.95rem] leading-snug">{s.proof}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </ChartFigure>
  );
}
