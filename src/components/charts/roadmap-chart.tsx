import { ChartFigure, Lines, forestFill, narrowSvg, step, wideSvg, wrap } from "./frame";
import type { RoadmapChart as Data } from "@/content/stories/grow";

const gateLabel = "To move on";
const months = (s: Data["steps"][number]) => `Months ${s.from}–${s.to}`;
const diamond = (x: number, y: number) => `M${x} ${y - 6}l6 6l-6 6l-6 -6z`;

export function RoadmapChart({ chart, className }: { chart: Data; className?: string }) {
  const end = chart.steps[chart.steps.length - 1].to;
  const tone = (name: string) => (name === chart.highlight ? forestFill : "fill-stone");
  const month = 1200 / end;

  // Phone layout: stages stacked down a vertical line, each as tall as its text.
  const stacked = chart.steps.reduce<{ s: Data["steps"][number]; y: number; goal: string[]; gate: string[]; h: number }[]>((list, s) => {
    const prev = list[list.length - 1];
    const goal = wrap(s.goal, 38);
    const gate = wrap(s.gate, 38);
    return [...list, { s, goal, gate, y: prev ? prev.y + prev.h : 0, h: 96 + (goal.length + gate.length) * 20 }];
  }, []);
  const last = stacked[stacked.length - 1];
  const height = last.y + last.h - 16;

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={
        <ol>
          {chart.steps.map((s) => (
            <li key={s.name}>{`${months(s)}, ${s.name}. Goal: ${s.goal}. ${gateLabel}: ${s.gate}.`}</li>
          ))}
        </ol>
      }
    >
      <svg viewBox="0 0 1200 300" role="img" aria-label={chart.alt} className={wideSvg}>
        {Array.from({ length: end }, (_, i) => (
          <text key={i} x={i * month + month / 2} y={16} fontSize={16} textAnchor="middle" className="fill-stone">{i + 1}</text>
        ))}
        {chart.steps.map((s, i) => {
          const x = (s.from - 1) * month;
          const w = (s.to - s.from + 1) * month;
          const chars = Math.floor((w - 24) / 9.2);
          return (
            <g key={s.name}>
              <rect x={x + 2} y={32} width={w - 4} height={10} className={`draw-x ${tone(s.name)}`} style={step(i * 3)} />
              <g className="draw-fade" style={step(i * 3 + 1)}>
                <line x1={x + 2} x2={x + 2} y1={50} y2={290} className="stroke-line/15" />
                <text x={x + 14} y={84} fontSize={23} fontWeight={600} className={s.name === chart.highlight ? forestFill : "fill-paper"}>{s.name}</text>
                <text x={x + 14} y={109} fontSize={16} className="fill-stone">{months(s)}</text>
                <Lines lines={wrap(s.goal, chars)} x={x + 14} y={142} size={18} />
                <line x1={x + 14} x2={x + w - 14} y1={204} y2={204} className="stroke-line/15" />
                <path d={diamond(x + 20, 226)} className={tone(s.name)} />
                <text x={x + 34} y={232} fontSize={16} className="fill-stone">{gateLabel}</text>
                <Lines lines={wrap(s.gate, chars)} x={x + 14} y={260} size={17} />
              </g>
            </g>
          );
        })}
      </svg>

      <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={chart.alt} className={narrowSvg}>
        {stacked.map(({ s, y, h, goal, gate }, i) => {
          const gateY = y + 58 + goal.length * 20;
          return (
            <g key={s.name}>
              <rect x={2} y={y + 2} width={8} height={h - 8} className={`draw-y ${tone(s.name)}`} style={{ ...step(i * 3), transformOrigin: "top" }} />
              <g className="draw-fade" style={step(i * 3 + 1)}>
                <text x={28} y={y + 18} fontSize={19} fontWeight={600} className={s.name === chart.highlight ? forestFill : "fill-paper"}>{s.name}</text>
                <text x={360} y={y + 17} fontSize={13} textAnchor="end" className="fill-stone">{months(s)}</text>
                <Lines lines={goal} x={28} y={y + 44} size={14.5} leading={1.38} />
                <path d={diamond(34, gateY)} className={tone(s.name)} />
                <text x={48} y={gateY + 4.5} fontSize={13} className="fill-stone">{gateLabel}</text>
                <Lines lines={gate} x={28} y={gateY + 28} size={14.5} leading={1.38} />
              </g>
            </g>
          );
        })}
      </svg>
    </ChartFigure>
  );
}
