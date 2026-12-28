import { ChartFigure, step } from "./frame";
import type { PlanChart as Data } from "@/content/stories/define";

/** Vertical session timeline with the owner's hours and ours drawn on one scale. */
export function SessionsChart({ chart, className }: { chart: Data; className?: string }) {
  const max = Math.max(...chart.steps.flatMap((s) => [s.ownerHours, s.ourHours]));
  const { labels, totals } = chart;

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={null}
      legend={
        <p className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line/15 pt-4 text-sm">
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-[2px] bg-[var(--color-logo-ring)]" />
            {labels.withOwner}: <strong className="font-semibold tabular-nums">{totals.ownerHours} h</strong>
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-[2px] bg-signal" />
            {labels.ourWork}: <strong className="font-semibold tabular-nums">{totals.ourHours} h</strong>
          </span>
        </p>
      }
    >
      <ol aria-label={chart.alt}>
        {chart.steps.map((s, i) => {
          const on = s.name === chart.highlight;
          const bars = [
            { label: labels.withOwner, hours: s.ownerHours, color: "bg-[var(--color-logo-ring)]" },
            { label: labels.ourWork, hours: s.ourHours, color: "bg-signal" },
          ];
          return (
            <li key={s.name} className="relative pb-8 ps-7 last:pb-2">
              <span aria-hidden className={`absolute inset-y-0 start-[0.3rem] w-px bg-line/20 ${i === chart.steps.length - 1 ? "hidden" : ""}`} />
              <span aria-hidden className={`absolute start-0 top-1.5 size-[0.7rem] rounded-full border-2 border-[var(--color-logo-ring)] ${on ? "bg-[var(--color-logo-ring)]" : "bg-ink"}`} />
              <div className="draw-fade grid gap-x-8 gap-y-4 lg:grid-cols-[1.1fr_1.2fr_1.2fr]" style={step(i * 2)}>
                <div>
                  <p className="caption-mono uppercase text-stone">{labels.week} {s.week}</p>
                  <p className={`mt-1 font-display text-xl font-semibold tracking-[-0.01em] ${on ? "text-[var(--color-logo-ring)]" : ""}`}>{s.name}</p>
                  <p className="mt-2 text-[0.95rem] font-medium">
                    <span className="sr-only">{labels.output}: </span>
                    <span aria-hidden className="me-2 text-stone">→</span>
                    {s.output}
                  </p>
                </div>
                <ul className="space-y-1.5 text-[0.95rem] leading-snug text-paper/75">
                  {s.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <dl className="space-y-3 text-sm">
                  {bars.map((b) => (
                    <div key={b.label}>
                      <dt className="flex justify-between gap-3 text-stone">
                        {b.label}
                        <span className="font-semibold text-paper tabular-nums">{b.hours} h</span>
                      </dt>
                      <dd aria-hidden className="mt-1 h-2">
                        <span className="block h-full" style={{ width: `${(b.hours / max) * 100}%` }}>
                          <span className={`draw-x block h-full rounded-e ${b.color}`} style={step(i * 2 + 1)} />
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          );
        })}
      </ol>
    </ChartFigure>
  );
}
