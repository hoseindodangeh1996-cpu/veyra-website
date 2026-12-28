import { ChartFigure, step } from "./frame";
import type { SystemChart as Data } from "@/content/stories/design";

/** Core elements on top, the touchpoints they feed below, numbered in order of work. */
export function SystemChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <div role="group" aria-label={chart.alt}>
        <div className="draw-fade rounded bg-forest p-5 text-ivory">
          <p className="caption-mono text-center uppercase text-gold">{chart.coreLabel}</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {chart.core.map((c) => (
              <li key={c} className="rounded border border-ivory/30 px-4 py-2 font-display font-semibold">{c}</li>
            ))}
          </ul>
        </div>
        <span aria-hidden className="mx-auto block h-8 w-px bg-line/30" />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chart.touchpoints.map((t, i) => {
            const on = t.label === chart.highlight;
            return (
              <li key={t.label} className={`draw-fade rounded border border-line/15 border-t-[3px] p-4 ${on ? "border-t-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : "border-t-stone"}`} style={step(i + 1)}>
                <p className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-stone text-sm font-bold tabular-nums">{t.priority}</span>
                  <span className="min-w-0 flex-1 font-display text-lg font-semibold">{t.label}</span>
                  <span className="caption-mono uppercase text-stone">{t.when}</span>
                </p>
                <p className="caption-mono mt-3 uppercase text-stone">{chart.usesLabel}</p>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {t.uses.map((u) => (
                    <li key={u} className="rounded-sm bg-paper/[0.07] px-2 py-1 text-sm">{u}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </ChartFigure>
  );
}
