import { ChartFigure, step } from "./frame";
import { pillarStyle } from "./pillar-styles";
import type { CalendarChart as Data, PillarId } from "@/content/stories/produce";

/** A month grid from lg up; on smaller screens each week is a short day list. */
export function CalendarChart({ chart, className }: { chart: Data; className?: string }) {
  const entry = (id: PillarId) => chart.legend.find((l) => l.id === id)!;
  const chip = (id: PillarId) => (
    <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-sm text-xs font-bold ${pillarStyle[id]}`}>{entry(id).short}</span>
  );

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={null}
      legend={
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {chart.legend.map((l) => (
            <li key={l.id} className="flex items-center gap-2">
              {chip(l.id)}
              <span className={l.label === chart.highlight ? "font-semibold" : ""}>{l.label}</span>
            </li>
          ))}
        </ul>
      }
    >
      <table aria-label={chart.alt} className="hidden w-full table-fixed border-collapse text-sm lg:table">
        <thead>
          <tr>
            <th scope="col" className="caption-mono pb-2 text-start font-normal uppercase text-stone">{chart.weekLabel}</th>
            {chart.dayLabels.map((day) => (
              <th key={day} scope="col" className="pb-2 ps-2 text-start font-semibold">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.weeks.map((w, n) => (
            <tr key={w.week} className="draw-fade" style={step(n * 2)}>
              <th scope="row" className="border border-line/15 ps-2 text-start font-display text-lg font-semibold">{w.week}</th>
              {w.days.map((id, i) => (
                <td key={i} className={`h-24 border border-line/15 p-2 align-top ${id ? "" : "bg-paper/[0.04]"}`}>
                  {id && (
                    <span className="flex flex-col items-start gap-1.5">
                      {chip(id)}
                      <span className="leading-tight">{entry(id).label}</span>
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ol aria-label={chart.alt} className="grid grid-cols-2 gap-x-4 gap-y-6 lg:hidden">
        {chart.weeks.map((w, n) => (
          <li key={w.week} className="draw-fade" style={step(n)}>
            <p className="font-display font-semibold">{chart.weekLabel} {w.week}</p>
            <ul className="mt-2 border-t border-line/15">
              {w.days.map(
                (id, i) =>
                  id && (
                    <li key={i} className="flex items-center gap-2 border-b border-line/10 py-2 text-sm">
                      <span className="w-8 shrink-0 text-stone">{chart.dayLabels[i]}</span>
                      {chip(id)}
                      <span className="min-w-0 leading-tight">{entry(id).label}</span>
                    </li>
                  ),
              )}
            </ul>
          </li>
        ))}
      </ol>
    </ChartFigure>
  );
}
