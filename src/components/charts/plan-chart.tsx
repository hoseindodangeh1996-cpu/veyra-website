import { ChartFigure, step } from "./frame";
import type { PlanChart as Data } from "@/content/stories/discover";

/** Week-by-week timeline: four columns from lg up, a vertical line on smaller screens. */
export function PlanChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ol aria-label={chart.alt} className="grid lg:grid-cols-4 lg:gap-x-1">
        {chart.steps.map((s, i) => {
          const on = s.name === chart.highlight;
          return (
            <li key={s.week} className="relative pb-8 ps-6 last:pb-0 lg:pb-0 lg:ps-0 lg:pt-7">
              <span
                aria-hidden
                style={step(i * 2)}
                className={`draw-y absolute inset-y-0 start-0 w-1.5 !origin-top lg:bottom-auto lg:end-0 lg:h-1.5 lg:w-auto ${on ? "bg-[var(--color-logo-ring)]" : "bg-stone"} ${i < chart.steps.length - 1 ? "max-lg:mb-1" : ""}`}
              />
              <div className="draw-fade flex h-full flex-col lg:pe-4" style={step(i * 2 + 1)}>
                <p className="caption-mono uppercase text-stone">Week {s.week}</p>
                <p className={`mt-1 font-display text-xl font-semibold tracking-[-0.01em] ${on ? "text-[var(--color-logo-ring)]" : ""}`}>{s.name}</p>
                <ul className="mt-4 mb-5 space-y-2 text-[0.95rem] leading-snug text-paper/75">
                  {s.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="mt-auto border-t border-line/15 pt-3 text-[0.95rem] font-medium">
                  <span className="sr-only">Result: </span>
                  <span aria-hidden className="me-2 text-stone">→</span>
                  {s.output}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </ChartFigure>
  );
}
