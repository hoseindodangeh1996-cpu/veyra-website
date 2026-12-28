import { ChartFigure, Lines, forestFill, narrowSvg, step, wideSvg, wrap } from "./frame";
import type { SwotChart as Data } from "@/content/stories/grow";

type Cell = Data["cells"][number];

function Box({ cell, on, x, y, w, h, i, size }: { cell: Cell; on: boolean; x: number; y: number; w: number; h: number; i: number; size: number }) {
  return (
    <g className="draw-fade" style={step(i)}>
      <rect x={x} y={y} width={w} height={h} rx={4} className={on ? `${forestFill} opacity-10` : "fill-paper opacity-[0.045]"} />
      <rect x={x} y={y} width={w} height={3} className={on ? forestFill : "fill-stone opacity-60"} />
      <text x={x + 20} y={y + 38} fontSize={size + 4} fontWeight={600} className="fill-paper">{cell.label}</text>
      {cell.items.map((item, n) => (
        <g key={item}>
          <rect x={x + 20} y={y + 64 + n * 30} width={6} height={6} className={on ? forestFill : "fill-stone"} />
          <Lines lines={wrap(item, 40)} x={x + 36} y={y + 72 + n * 30} size={size} />
        </g>
      ))}
    </g>
  );
}

export function SwotChart({ chart, className }: { chart: Data; className?: string }) {
  const on = (c: Cell) => chart.highlight.includes(c.label);
  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={chart.cells.map((c) => (
        <div key={c.label}>
          <p>{c.label}</p>
          <ul>{c.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      ))}
    >
      {/* cells arrive in reading order: top-left, top-right, bottom-left, bottom-right */}
      <svg viewBox="0 0 1000 340" role="img" aria-label={chart.alt} className={wideSvg}>
        {chart.cells.map((c, i) => (
          <Box key={c.label} cell={c} on={on(c)} i={i} size={17} x={c.pos.endsWith("left") ? 0 : 504} y={c.pos.startsWith("top") ? 0 : 174} w={496} h={166} />
        ))}
      </svg>
      <svg viewBox="0 0 360 658" role="img" aria-label={chart.alt} className={narrowSvg}>
        {chart.cells.map((c, i) => (
          <Box key={c.label} cell={c} on={on(c)} i={i} size={14} x={0} y={i * 166} w={360} h={160} />
        ))}
      </svg>
    </ChartFigure>
  );
}
