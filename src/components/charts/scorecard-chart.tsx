import { ChartFigure, step } from "./frame";
import type { DirectionsChart as Data } from "@/content/stories/design";

const tint = "bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]";

/** Options as columns, criteria as rows; five dots repeat each score. */
export function ScorecardChart({ chart, className }: { chart: Data; className?: string }) {
  const focus = chart.options.findIndex((o) => o.name === chart.chosen);
  const max = chart.criteria.length * 5;

  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <table aria-label={chart.alt} className="w-full table-fixed border-collapse text-sm">
        <thead>
          <tr>
            <th scope="col" className="caption-mono w-[31%] pb-3 text-start align-bottom font-normal uppercase text-stone">{chart.criteriaLabel}</th>
            {chart.options.map((o, i) => (
              <th key={o.name} scope="col" className={`px-2 pt-3 pb-3 text-center align-top ${i === focus ? tint : ""}`}>
                <span className="font-display text-base font-semibold leading-tight">{o.name}</span>
                <span className="mt-1 hidden font-normal text-stone sm:block">{o.idea}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.criteria.map((c, n) => (
            <tr key={c.label} className="draw-fade border-t border-line/15" style={step(n)}>
              <th scope="row" className="py-3 pe-2 text-start font-medium">{c.label}</th>
              {c.scores.map((score, i) => (
                <td key={i} className={`px-1 py-3 text-center ${i === focus ? tint : ""}`}>
                  <span className={`block tabular-nums ${i === focus ? "font-semibold" : "text-paper/75"}`}>{score}</span>
                  <span aria-hidden className="mt-1 flex justify-center gap-[3px]">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <span key={v} className={`size-2 rounded-full ${v > score ? "bg-paper/15" : i === focus ? "bg-[var(--color-logo-ring)]" : "bg-stone"}`} />
                    ))}
                  </span>
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line/40">
            <th scope="row" className="py-3 pe-2 text-start font-semibold">{chart.totalLabel}</th>
            {chart.totals.map((t, i) => (
              <td key={i} className={`px-1 py-3 text-center font-display text-xl font-semibold tabular-nums ${i === focus ? `${tint} text-[var(--color-logo-ring)]` : ""}`}>
                {t}
                <span className="text-sm font-normal text-stone"> / {max}</span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <dl className="mt-4 space-y-1 text-sm sm:hidden">
        {chart.options.map((o) => (
          <div key={o.name} className="flex flex-wrap gap-x-2">
            <dt className="font-semibold">{o.name}:</dt>
            <dd className="text-stone">{o.idea}</dd>
          </div>
        ))}
      </dl>
    </ChartFigure>
  );
}
