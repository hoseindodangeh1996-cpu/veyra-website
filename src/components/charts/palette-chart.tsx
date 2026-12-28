import { ChartFigure, step } from "./frame";
import type { PaletteChart as Data } from "@/content/stories/design";

/** Proportion bar plus one swatch per colour. The hex values belong to the example brand, not to this site. */
export function PaletteChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <div aria-hidden className="draw-x flex h-12 overflow-hidden rounded border border-line/15">
        {chart.swatches.map((s) => (
          <span key={s.name} style={{ width: `${s.share}%`, background: s.hex }} />
        ))}
      </div>
      <ul aria-label={chart.alt} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {chart.swatches.map((s, i) => {
          const on = s.name === chart.highlight;
          return (
            <li key={s.name} className={`draw-fade flex flex-col overflow-hidden rounded border ${on ? "border-[var(--color-logo-ring)]" : "border-line/15"}`} style={step(i + 1)}>
              <div className="flex h-28 flex-col justify-between p-4" style={{ background: s.hex, color: s.on }}>
                <p className="font-display text-xl font-semibold">{s.name}</p>
                <p className="flex items-baseline justify-between gap-2">
                  <span className="text-2xl">Aa</span>
                  <span className="text-sm tabular-nums">{s.hex}</span>
                </p>
              </div>
              <dl className="flex-1 space-y-2 p-4 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="font-semibold">{s.role}</dt>
                  <dd className="tabular-nums">{s.share}%</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-line/10 pt-2">
                  <dt className="text-stone">{chart.ratioLabel}</dt>
                  <dd className="tabular-nums">{s.ratio.toFixed(1)}:1</dd>
                </div>
                <div className="border-t border-line/10 pt-2 text-paper/75">
                  <dt className="sr-only">Use</dt>
                  <dd>{s.use}</dd>
                </div>
              </dl>
            </li>
          );
        })}
      </ul>
    </ChartFigure>
  );
}
