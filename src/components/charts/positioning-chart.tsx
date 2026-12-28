import { ChartFigure, Lines, forestFill, narrowSvg, step, wideSvg, wrap } from "./frame";
import type { PositioningChart as Data } from "@/content/stories/discover";

type P = Data["points"][number];

/** Two-axis map (0 to 100) with an arrow from where the business is to where it wants to be. */
export function PositioningChart({ chart, className }: { chart: Data; className?: string }) {
  const today = chart.points.find((p) => p.kind === "today");
  const target = chart.points.find((p) => p.kind === "target");

  const svg = (narrow: boolean) => {
    const width = narrow ? 360 : 960;
    const height = narrow ? 420 : 540;
    const left = narrow ? 28 : 40;
    const top = 8;
    const right = width - 4;
    const bottom = height - 36;
    // inset the 0–100 range so dots and their labels stay inside the frame
    const inset = narrow ? 40 : 46;
    const px = (p: P) => left + (p.x / 100) * (right - left);
    const py = (p: P) => bottom - 8 - (p.y / 100) * (bottom - 8 - top - inset);
    const size = narrow ? 13 : 17;
    const midY = (top + bottom) / 2;

    const label = (p: P) => {
      const x = px(p);
      const y = py(p);
      const lines = wrap(p.label, narrow ? 15 : 22);
      const strong = p.kind !== "competitor";
      const shared = { lines, size, leading: 1.25, weight: strong ? 700 : 400, className: strong ? forestFill : "fill-paper" };
      if (p.kind === "target") return <Lines {...shared} x={x} y={y - 16 - (lines.length - 1) * size * 1.25} anchor="middle" />;
      if (p.kind === "today" || p.x > 60) return <Lines {...shared} x={x} y={y + size + 12} anchor="middle" />;
      return <Lines {...shared} x={x + 14} y={y + size / 3} />;
    };

    let arrow = null;
    if (today && target) {
      const [x1, y1, x2, y2] = [px(today), py(today), px(target), py(target)];
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const at = (x: number, y: number, d: number, turn = 0) => `${x + d * Math.cos(angle + turn)} ${y + d * Math.sin(angle + turn)}`;
      const tip = at(x2, y2, -14).split(" ").map(Number);
      arrow = (
        <g className="draw-fade" style={step(7)}>
          <path d={`M${at(x1, y1, 14)}L${tip[0]} ${tip[1]}`} fill="none" strokeWidth={2} strokeDasharray="6 5" className="stroke-[var(--color-logo-ring)]" />
          <path d={`M${tip[0]} ${tip[1]}L${at(tip[0], tip[1], -11, 0.45)}L${at(tip[0], tip[1], -11, -0.45)}Z`} className={forestFill} />
        </g>
      );
    }

    return (
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chart.alt} className={narrow ? narrowSvg : wideSvg}>
        <rect x={left} y={top} width={right - left} height={bottom - top} rx={4} className="fill-paper opacity-[0.035]" />
        <line x1={(left + right) / 2} x2={(left + right) / 2} y1={top} y2={bottom} className="stroke-line/15" />
        <line x1={left} x2={right} y1={midY} y2={midY} className="stroke-line/15" />
        <path d={`M${left} ${top}V${bottom}H${right}`} fill="none" className="stroke-line/40" />

        <text x={left} y={bottom + 22} fontSize={size} className="fill-stone">{chart.xAxis.low}</text>
        <text x={(left + right) / 2} y={bottom + 22} fontSize={size} fontWeight={600} textAnchor="middle" className="fill-paper">{chart.xAxis.label} →</text>
        <text x={right} y={bottom + 22} fontSize={size} textAnchor="end" className="fill-stone">{chart.xAxis.high}</text>
        <g transform={`rotate(-90 ${left - 10} ${midY})`}>
          <text x={left - 10 - (bottom - top) / 2} y={midY} fontSize={size} className="fill-stone">{chart.yAxis.low}</text>
          <text x={left - 10} y={midY} fontSize={size} fontWeight={600} textAnchor="middle" className="fill-paper">{chart.yAxis.label} →</text>
          <text x={left - 10 + (bottom - top) / 2} y={midY} fontSize={size} textAnchor="end" className="fill-stone">{chart.yAxis.high}</text>
        </g>

        {arrow}
        {chart.points.map((p, i) => (
          <g key={p.label} className="draw-fade" style={step(i)}>
            {p.kind === "today" ? (
              <circle cx={px(p)} cy={py(p)} r={8} strokeWidth={3} className="fill-ink stroke-[var(--color-logo-ring)]" />
            ) : (
              <circle cx={px(p)} cy={py(p)} r={p.kind === "target" ? 9 : 7} className={p.kind === "target" ? forestFill : "fill-stone"} />
            )}
            {label(p)}
          </g>
        ))}
      </svg>
    );
  };

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={
        <table>
          <thead>
            <tr><th>Option</th><th>{`${chart.xAxis.label} (0 ${chart.xAxis.low}, 100 ${chart.xAxis.high})`}</th><th>{`${chart.yAxis.label} (0 ${chart.yAxis.low}, 100 ${chart.yAxis.high})`}</th></tr>
          </thead>
          <tbody>
            {chart.points.map((p) => (
              <tr key={p.label}><th>{p.label}</th><td>{p.x}</td><td>{p.y}</td></tr>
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
