import { ChartFigure, forestFill, narrowSvg, step, wideSvg } from "./frame";
import type { OrdersChart as Data } from "@/content/stories/grow";

const MAX = 35;
const TICKS = Array.from({ length: MAX / 5 + 1 }, (_, i) => i * 5);

/** Bar segment from y (top) down, with an optional rounded top. */
const segment = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x} ${y + h}V${y + r}q0 ${-r} ${r} ${-r}H${x + w - r}q${r} 0 ${r} ${r}V${y + h}Z`;

/** Stacked bars: repeat orders at the bottom, first orders on top. */
export function OrdersChart({ chart, className }: { chart: Data; className?: string }) {
  const title = chart.yAxis.replace(/\s*\(.*\)$/, "");

  const svg = (narrow: boolean) => {
    const width = narrow ? 360 : 1000;
    const height = narrow ? 340 : 440;
    const left = narrow ? 28 : 44;
    const base = height - 56;
    const unit = (base - 48) / MAX;
    const slot = (width - left) / chart.data.length;
    const bar = narrow ? 34 : 72;
    const size = narrow ? 13 : 15;
    return (
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chart.alt} className={narrow ? narrowSvg : wideSvg}>
        <text x={0} y={14} fontSize={size} className="fill-stone">{title}</text>
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={left} x2={width} y1={base - t * unit} y2={base - t * unit} className={t ? "stroke-line/10" : "stroke-line/40"} />
            <text x={left - 8} y={base - t * unit + 4} fontSize={size} textAnchor="end" className="fill-stone tabular-nums">{t}</text>
          </g>
        ))}
        {chart.data.map((d, i) => {
          const x = left + i * slot + (slot - bar) / 2;
          const repeatH = d.repeat * unit;
          const firstH = d.first * unit;
          const total = d.repeat + d.first;
          return (
            <g key={d.x}>
              <g className="draw-y" style={step(i)}>
                <path d={segment(x, base - repeatH, bar, repeatH, d.first ? 0 : 4)} className={forestFill} />
                {/* 2 units of page colour separate the two segments */}
                {d.first > 0 && <path d={segment(x, base - repeatH - firstH, bar, firstH - 2, Math.min(4, firstH - 2))} className="fill-signal" />}
              </g>
              <text x={x + bar / 2} y={base - total * unit - 8} fontSize={size + 1} fontWeight={600} textAnchor="middle" className="draw-fade fill-paper" style={step(i + 4)}>{total}</text>
              <text x={x + bar / 2} y={base + 20} fontSize={size} textAnchor="middle" className="fill-stone">{d.x}</text>
            </g>
          );
        })}
        <text x={left + (width - left) / 2} y={height - 8} fontSize={size} textAnchor="middle" className="fill-stone">{chart.xAxis}</text>
      </svg>
    );
  };

  return (
    <ChartFigure
      chart={chart}
      className={className}
      legend={
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2" aria-hidden>
          {chart.series.map((name, i) => (
            <li key={name} className="flex items-center gap-2 text-sm text-paper/75">
              <span className={`size-3 rounded-[2px] ${i ? "bg-signal" : "bg-[var(--color-logo-ring)]"}`} />
              {name}
            </li>
          ))}
        </ul>
      }
      data={
        <table>
          <thead>
            <tr><th>{chart.xAxis}</th>{chart.series.map((s) => <th key={s}>{s}</th>)}</tr>
          </thead>
          <tbody>
            {chart.data.map((d) => (
              <tr key={d.x}><th>{d.x}</th><td>{d.repeat}</td><td>{d.first}</td></tr>
            ))}
          </tbody>
        </table>
      }
    >
      {svg(false)}
      {svg(true)}
    </ChartFigure>
  );
}
