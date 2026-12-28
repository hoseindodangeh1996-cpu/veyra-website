import { ChartFigure, step } from "./frame";
import type { ReasonsChart as Data } from "@/content/stories/discover";

/** Ranked bars against the number of people asked. Label above the bar on phones. */
export function ReasonsChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <p className="caption-mono mb-4 text-end uppercase text-stone" aria-hidden>{chart.unit}</p>
      <ul aria-label={chart.alt} className="space-y-4 sm:space-y-3">
        {chart.bars.map((b, i) => {
          const on = b.label === chart.highlight;
          return (
            <li key={b.label} className="grid grid-cols-[1fr_2rem] items-center gap-x-3 gap-y-1.5 sm:grid-cols-[13rem_1fr_2rem]">
              <span className={`col-span-2 sm:col-span-1 ${on ? "font-semibold" : ""}`}>{b.label}</span>
              <span aria-hidden className="h-6 border-s border-line/40">
                <span className="block h-full" style={{ width: `${(b.value / chart.total) * 100}%` }}>
                  <span className={`draw-x block h-full rounded-e ${on ? "bg-[var(--color-logo-ring)]" : "bg-paper/20"}`} style={step(i)} />
                </span>
              </span>
              <span className="text-end font-semibold tabular-nums">
                {b.value}
                <span className="sr-only"> {chart.unit}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </ChartFigure>
  );
}
