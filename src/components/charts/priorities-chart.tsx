import { ChartFigure, forestFill, narrowSvg, step, wideSvg } from "./frame";
import type { PrioritiesChart as Data } from "@/content/stories/define";

type Item = Data["items"][number];

const dot: Record<Item["decision"], { shape: string; text: string; badge: string }> = {
  Now: { shape: `${forestFill} stroke-[var(--color-logo-ring)]`, text: "fill-ivory", badge: "bg-forest text-ivory" },
  Later: { shape: "fill-ink stroke-stone", text: "fill-paper", badge: "border border-stone" },
  Drop: { shape: "fill-ink stroke-stone [stroke-dasharray:3_3]", text: "fill-stone", badge: "border border-dashed border-stone text-stone" },
};

/** Effort/impact 2x2 with numbered dots; the list beside it (below on phones) names them. */
export function PrioritiesChart({ chart, className }: { chart: Data; className?: string }) {
  const svg = (narrow: boolean) => {
    const width = narrow ? 360 : 520;
    const height = narrow ? 370 : 470;
    const left = 28;
    const bottom = height - 30;
    const w = width - left;
    const h = bottom;
    const size = narrow ? 13 : 14;
    const r = narrow ? 13 : 15;
    return (
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chart.alt} className={narrow ? narrowSvg : wideSvg}>
        {chart.quadrants.map((q) => {
          const x = left + (q.pos.endsWith("left") ? 0 : w / 2);
          const y = q.pos.startsWith("top") ? 0 : h / 2;
          const on = q.label === chart.highlight;
          return (
            <g key={q.pos}>
              <rect x={x + 2} y={y + 2} width={w / 2 - 4} height={h / 2 - 4} rx={4} className={on ? `${forestFill} opacity-[0.12]` : "fill-paper opacity-[0.045]"} />
              <text
                x={q.pos.endsWith("left") ? x + 12 : x + w / 2 - 12}
                y={q.pos.startsWith("top") ? y + 22 : y + h / 2 - 14}
                textAnchor={q.pos.endsWith("left") ? "start" : "end"}
                fontSize={size + 1}
                fontWeight={600}
                className={on ? forestFill : "fill-stone"}
              >
                {q.label}
              </text>
            </g>
          );
        })}
        {chart.items.map((item, i) => {
          const x = left + (item.effort / 10) * w;
          const y = h - (item.impact / 10) * h;
          return (
            <g key={item.n} className="draw-fade" style={step(i * 2)}>
              <circle cx={x} cy={y} r={r} strokeWidth={1.5} className={dot[item.decision].shape} />
              <text x={x} y={y + 4.5} fontSize={size} fontWeight={700} textAnchor="middle" className={dot[item.decision].text}>{item.n}</text>
            </g>
          );
        })}

        <text x={left} y={bottom + 20} fontSize={size} className="fill-stone">{chart.xAxis.low}</text>
        <text x={left + w / 2} y={bottom + 20} fontSize={size} fontWeight={600} textAnchor="middle" className="fill-paper">{chart.xAxis.label} →</text>
        <text x={width} y={bottom + 20} fontSize={size} textAnchor="end" className="fill-stone">{chart.xAxis.high}</text>
        <g transform={`rotate(-90 16 ${h / 2})`}>
          <text x={16 - h / 2} y={h / 2} fontSize={size} className="fill-stone">{chart.yAxis.low}</text>
          <text x={16} y={h / 2} fontSize={size} fontWeight={600} textAnchor="middle" className="fill-paper">{chart.yAxis.label} →</text>
          <text x={16 + h / 2} y={h / 2} fontSize={size} textAnchor="end" className="fill-stone">{chart.yAxis.high}</text>
        </g>
      </svg>
    );
  };

  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-7">
          {svg(false)}
          {svg(true)}
        </div>
        <ol className="lg:col-span-5">
          {chart.items.map((item) => (
            <li key={item.n} className="flex items-center gap-3 border-b border-line/10 py-3 first:pt-0">
              <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold ${dot[item.decision].badge}`}>{item.n}</span>
              <span className="min-w-0 flex-1">{item.label}</span>
              <span className="caption-mono uppercase text-stone">{item.decision}</span>
              <span className="sr-only">{`, ${chart.xAxis.label} ${item.effort} of 10, ${chart.yAxis.label} ${item.impact} of 10`}</span>
            </li>
          ))}
        </ol>
      </div>
    </ChartFigure>
  );
}
