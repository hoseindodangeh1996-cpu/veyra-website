import { ChartFigure, step } from "./frame";
import type { CompetitorsChart as Data } from "@/content/stories/discover";

const tint = "bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]";

/** A real table from lg up; on smaller screens one block per criterion, so options stay side by side to compare. */
export function CompetitorsChart({ chart, className }: { chart: Data; className?: string }) {
  const focus = chart.columns.findIndex((c) => chart.highlight.endsWith(c));
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <table aria-label={chart.alt} className="hidden w-full table-fixed border-collapse text-start text-sm lg:table">
        <thead>
          <tr>
            <th scope="col" className="caption-mono pe-3 pb-3 text-start align-bottom font-normal uppercase text-stone">{chart.corner}</th>
            {chart.columns.map((c, i) => (
              <th key={c} scope="col" className={`px-3 pt-3 pb-3 text-start align-bottom font-semibold ${i === focus ? tint : ""}`}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((r, n) => (
            <tr key={r.label} className="draw-fade border-t border-line/15" style={step(n)}>
              <th scope="row" className="py-3.5 pe-3 text-start align-top font-medium">{r.label}</th>
              {r.values.map((v, i) => (
                <td key={i} className={`px-3 py-3.5 align-top ${i === focus ? `${tint} font-semibold` : "text-paper/75"}`}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-8 lg:hidden">
        {chart.rows.map((r, n) => (
          <div key={r.label} className="draw-fade" style={step(n)}>
            <p className="font-display text-lg font-semibold">{r.label}</p>
            <dl className="mt-2 border-t border-line/15">
              {r.values.map((v, i) => (
                <div key={i} className={`grid grid-cols-2 gap-3 border-b border-line/10 px-2 py-2 text-sm ${i === focus ? `${tint} font-semibold` : ""}`}>
                  <dt className={i === focus ? "" : "text-stone"}>{chart.columns[i]}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </ChartFigure>
  );
}
