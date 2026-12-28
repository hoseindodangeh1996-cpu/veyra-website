import { ChartFigure, step } from "./frame";
import { pillarStyle } from "./pillar-styles";
import type { PillarsChart as Data } from "@/content/stories/produce";

export function PillarsChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <div aria-hidden className="draw-x flex h-12 gap-0.5">
        {chart.items.map((p) => (
          <span key={p.id} className={`grid place-items-center rounded-sm text-sm font-semibold tabular-nums ${pillarStyle[p.id]}`} style={{ width: `${p.share}%` }}>
            {p.share}%
          </span>
        ))}
      </div>
      <ul aria-label={chart.alt} className="mt-4">
        {chart.items.map((p, i) => (
          <li key={p.id} className="draw-fade grid grid-cols-[1rem_1fr_auto] items-baseline gap-x-3 gap-y-1 border-b border-line/10 py-3 sm:grid-cols-[1rem_1fr_1.2fr_4rem_9rem]" style={step(i + 1)}>
            <span aria-hidden className={`size-4 self-center rounded-sm ${pillarStyle[p.id]}`} />
            <span className={p.label === chart.highlight ? "font-semibold" : "font-medium"}>{p.label}</span>
            <span className="col-start-2 text-paper/75 sm:col-start-auto">{p.answers}</span>
            <span className="col-start-3 row-start-1 text-end tabular-nums sm:col-start-auto sm:row-start-auto">{p.share}%</span>
            <span className="col-start-2 text-sm tabular-nums text-stone sm:col-start-auto sm:text-end">{p.posts} {chart.unit}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-end font-display text-lg font-semibold tabular-nums">{chart.total} {chart.unit}</p>
    </ChartFigure>
  );
}
