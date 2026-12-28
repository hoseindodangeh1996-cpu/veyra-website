import { ChartFigure, Lines, forestFill, narrowSvg, step, wideSvg, wrap } from "./frame";
import type { DirectionsChart as Data } from "@/content/stories/grow";

/** Growth (Ansoff) matrix: products across, customers down, risk rising away from the top-left. */
export function DirectionsChart({ chart, className }: { chart: Data; className?: string }) {
  const rows = chart.yAxis.map((a) => a.replace(/\s*\(.*\)$/, ""));

  const svg = (narrow: boolean) => {
    const width = narrow ? 360 : 800;
    const left = narrow ? 26 : 36;
    const top = 32;
    const w = (width - left - 4) / 2;
    const h = 180;
    const pad = narrow ? 10 : 20;
    return (
      <svg viewBox={`0 0 ${width} ${top + h * 2 + 4}`} role="img" aria-label={chart.alt} className={narrow ? narrowSvg : wideSvg}>
        {chart.xAxis.map((label, i) => (
          <text key={label} x={left + i * (w + 4) + w / 2} y={18} fontSize={narrow ? 13 : 15} textAnchor="middle" className="fill-stone">{label}</text>
        ))}
        {rows.map((label, i) => {
          const y = top + i * (h + 4) + h / 2;
          return (
            <text key={label} transform={`rotate(-90 ${narrow ? 12 : 16} ${y})`} x={narrow ? 12 : 16} y={y} fontSize={narrow ? 13 : 15} textAnchor="middle" className="fill-stone">{label}</text>
          );
        })}
        {chart.cells.map((c, i) => {
          const x = left + (c.pos.endsWith("left") ? 0 : w + 4);
          const y = top + (c.pos.startsWith("top") ? 0 : h + 4);
          const on = c.label === chart.highlight;
          const title = wrap(c.label, narrow ? 15 : 30);
          return (
            <g key={c.label} className="draw-fade" style={step(i * 2)}>
              <rect x={x} y={y} width={w} height={h} rx={4} className={on ? `${forestFill} opacity-[0.12]` : "fill-paper opacity-[0.045]"} />
              <rect x={x} y={y} width={w} height={3} className={on ? forestFill : "fill-stone opacity-60"} />
              <Lines lines={title} x={x + pad} y={y + 32} size={narrow ? 16 : 22} leading={1.2} weight={600} />
              <Lines lines={wrap(c.text, narrow ? 21 : 36)} x={x + pad} y={y + 32 + title.length * (narrow ? 19 : 26) + 8} size={narrow ? 13 : 16} />
              <text x={x + pad} y={y + h - 16} fontSize={narrow ? 12.5 : 14} fontWeight={on ? 600 : 400} className={on ? forestFill : "fill-stone"}>{c.risk}</text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={
        <ul>
          {chart.cells.map((c) => (
            <li key={c.label}>
              {`${c.label} (${chart.xAxis[c.pos.endsWith("left") ? 0 : 1]}, ${rows[c.pos.startsWith("top") ? 0 : 1]}): ${c.text}. ${c.risk}.`}
            </li>
          ))}
        </ul>
      }
    >
      {svg(false)}
      {svg(true)}
    </ChartFigure>
  );
}
