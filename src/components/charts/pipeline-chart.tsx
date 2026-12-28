import { ChartFigure, step } from "./frame";
import type { PipelineChart as Data } from "@/content/stories/produce";

/** Stages in order: a row of six from xl up, a vertical list below that. */
export function PipelineChart({ chart, className }: { chart: Data; className?: string }) {
  const { labels, totals } = chart;
  const max = Math.max(...chart.stages.map((s) => s.ourHours));

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={null}
      legend={
        <p className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-sm">
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-[2px] bg-[var(--color-logo-ring)]" />
            {labels.ourWork}: <strong className="font-semibold tabular-nums">{totals.ourHours} {labels.unit}</strong>
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-[2px] bg-signal" />
            {labels.owner}: <strong className="font-semibold tabular-nums">{totals.ownerHours} {labels.unit}</strong>
          </span>
        </p>
      }
    >
      <ol aria-label={chart.alt} className="grid gap-3 xl:grid-cols-6">
        {chart.stages.map((s, i) => {
          const on = s.name === chart.highlight;
          const bars = [
            { label: labels.ourWork, hours: s.ourHours, color: "bg-[var(--color-logo-ring)]" },
            { label: labels.owner, hours: s.ownerHours, color: "bg-signal" },
          ];
          return (
            <li key={s.name} className={`draw-fade relative flex flex-col rounded border border-line/15 p-4 ${on ? "bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : ""}`} style={step(i)}>
              {i < chart.stages.length - 1 && (
                <span aria-hidden className="absolute -bottom-3 left-7 h-3 w-px bg-line/40 xl:-right-3 xl:bottom-auto xl:left-auto xl:top-9 xl:h-px xl:w-3" />
              )}
              <p className="caption-mono text-stone">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-display text-lg font-semibold leading-tight xl:min-h-11">{s.name}</p>
              <dl className="mt-3 space-y-2 text-sm">
                {bars.map((b) => (
                  <div key={b.label}>
                    <dt className="flex justify-between gap-2 text-stone">
                      {b.label}
                      <span className="font-semibold tabular-nums text-paper">{b.hours} {labels.unit}</span>
                    </dt>
                    <dd aria-hidden className="mt-1 h-1.5 bg-paper/[0.07]">
                      <span className={`block h-full ${b.color}`} style={{ width: `${(b.hours / max) * 100}%` }} />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t border-line/15 pt-2 text-sm font-medium xl:mt-auto">{s.output}</p>
            </li>
          );
        })}
      </ol>
    </ChartFigure>
  );
}
