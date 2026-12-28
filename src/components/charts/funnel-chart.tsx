import { ChartFigure, forestFill, narrowSvg, step, wideSvg } from "./frame";
import type { FunnelChart as Data } from "@/content/stories/grow";

export function FunnelChart({ chart, className }: { chart: Data; className?: string }) {
  const max = Math.max(...chart.stages.map((s) => s.value));
  const drops = chart.stages.slice(1).map((s, i) => {
    const lost = chart.stages[i].value - s.value;
    return { lost, percent: Math.round((lost / chart.stages[i].value) * 100) };
  });
  const bar = (on: boolean) => (on ? forestFill : "fill-paper opacity-[0.16]");

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={
        <table>
          <thead>
            <tr><th>Stage</th><th>{chart.unit}</th><th>Drop from the step before</th></tr>
          </thead>
          <tbody>
            {chart.stages.map((s, i) => (
              <tr key={s.label}>
                <th>{s.label}</th>
                <td>{s.value}</td>
                <td>{i ? `${drops[i - 1].lost} (${drops[i - 1].percent}%)` : "none"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    >
      <svg viewBox="0 0 1000 344" role="img" aria-label={chart.alt} className={wideSvg}>
        {chart.stages.map((s, i) => {
          const on = s.label === chart.highlight;
          const w = (s.value / max) * 600;
          const y = i * 72;
          return (
            <g key={s.label}>
              <text x={0} y={y + 34} fontSize={18} fontWeight={on ? 600 : 400} className="fill-paper">{s.label}</text>
              <rect x={500 - w / 2} y={y} width={w} height={56} rx={3} className={`draw-x ${bar(on)}`} style={{ ...step(i * 2), transformOrigin: "center" }} />
              <text x={500} y={y + 35} fontSize={20} fontWeight={600} textAnchor="middle" className={on ? "fill-ivory" : "fill-paper"}>{s.value}</text>
              {i > 0 && (
                <text x={1000} y={y - 2} fontSize={16} textAnchor="end" className="draw-fade fill-stone" style={step(i * 2)}>
                  −{drops[i - 1].lost} {chart.unit} ({drops[i - 1].percent}%)
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <svg viewBox="0 0 360 388" role="img" aria-label={chart.alt} className={narrowSvg}>
        {chart.stages.map((s, i) => {
          const on = s.label === chart.highlight;
          const w = (s.value / max) * 360;
          const y = i * 82;
          return (
            <g key={s.label}>
              <text x={0} y={y + 16} fontSize={15} fontWeight={on ? 600 : 400} className="fill-paper">{s.label}</text>
              <text x={360} y={y + 16} fontSize={15} fontWeight={600} textAnchor="end" className="fill-paper">{s.value} {chart.unit}</text>
              <rect x={180 - w / 2} y={y + 26} width={w} height={32} rx={3} className={`draw-x ${bar(on)}`} style={{ ...step(i * 2), transformOrigin: "center" }} />
              {i < drops.length && (
                <text x={180} y={y + 75} fontSize={13} textAnchor="middle" className="draw-fade fill-stone" style={step(i * 2 + 1)}>
                  −{drops[i].lost} {chart.unit} ({drops[i].percent}%)
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </ChartFigure>
  );
}
