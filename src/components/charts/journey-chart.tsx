import { ChartFigure, Lines, forestFill, narrowSvg, step, wideSvg, wrap } from "./frame";
import type { JourneyChart as Data } from "@/content/stories/discover";

type Stage = Data["stages"][number];

const diamond = (x: number, y: number) => `M${x} ${y - 6}l6 6l-6 6l-6 -6z`;

function Point({ x, y, on }: { x: number; y: number; on: boolean }) {
  return <circle cx={x} cy={y} r={on ? 8 : 6} className={on ? forestFill : "fill-paper"} />;
}

/** Stages left to right with feeling and drop-off below; turned on its side for phones. */
export function JourneyChart({ chart, className }: { chart: Data; className?: string }) {
  const on = (s: Stage) => s.label === chart.highlight;

  // wide: feeling 5 at the top
  const col = 200;
  const cx = (i: number) => i * col + col / 2;
  const cy = (e: number) => 150 + (5 - e) * 30;

  // phone: one row per stage, feeling read left (1) to right (5) in its own column
  const nx = (e: number) => 258 + (e - 1) * 23;
  const rows = chart.stages.reduce<{ s: Stage; y: number; doing: string[]; stuck: string[]; h: number }[]>((list, s) => {
    const prev = list[list.length - 1];
    const doing = wrap(s.doing, 28);
    const stuck = s.stuck ? wrap(s.stuck, 26) : [];
    return [...list, { s, doing, stuck, y: prev ? prev.y + prev.h : 56, h: 92 + doing.length * 19 + (stuck.length ? stuck.length * 19 + 6 : 0) }];
  }, []);
  const last = rows[rows.length - 1];
  const height = last.y + last.h - 14;

  return (
    <ChartFigure
      chart={chart}
      className={className}
      data={
        <table>
          <thead>
            <tr><th>Stage</th><th>What happens</th><th>{chart.emotionLabel}</th><th>{chart.remainingLabel}</th><th>Where it sticks</th></tr>
          </thead>
          <tbody>
            {chart.stages.map((s) => (
              <tr key={s.label}>
                <th>{s.label}</th><td>{s.doing}</td><td>{s.emotion}</td><td>{s.remaining}</td><td>{s.stuck ?? "none"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    >
      <svg viewBox="0 0 1200 500" role="img" aria-label={chart.alt} className={wideSvg}>
        {chart.stages.map((s, i) => (
          <g key={s.label}>
            {on(s) && <rect x={i * col} y={0} width={col} height={500} rx={4} className={`${forestFill} opacity-[0.09]`} />}
            {i > 0 && <line x1={i * col} x2={i * col} y1={0} y2={500} className="stroke-line/10" />}
            <text x={i * col + 12} y={28} fontSize={18} fontWeight={600} className={on(s) ? forestFill : "fill-paper"}>{s.label}</text>
            <Lines lines={wrap(s.doing, 22)} x={i * col + 12} y={56} size={16} className="fill-stone" />
          </g>
        ))}
        <text x={12} y={125} fontSize={16} className="fill-stone">{chart.emotionLabel}</text>
        <polyline points={chart.stages.map((s, i) => `${cx(i)},${cy(s.emotion)}`).join(" ")} fill="none" strokeWidth={2} className="draw-fade stroke-paper/50" style={step(2)} />
        {chart.stages.map((s, i) => {
          const h = (s.remaining / 100) * 80;
          return (
            <g key={s.label}>
              <g className="draw-fade" style={step(i + 2)}>
                <Point x={cx(i)} y={cy(s.emotion)} on={on(s)} />
                <text x={cx(i) + 14} y={cy(s.emotion) - 8} fontSize={16} fontWeight={600} className="fill-paper">{s.emotion}</text>
              </g>
              <rect x={cx(i) - 28} y={420 - h} width={56} height={h} rx={3} className={`draw-y ${on(s) ? forestFill : "fill-paper opacity-[0.18]"}`} style={step(i)} />
              <text x={cx(i)} y={412 - h} fontSize={17} fontWeight={600} textAnchor="middle" className="fill-paper">{s.remaining}</text>
              {s.stuck && (
                <g className="draw-fade" style={step(i + 6)}>
                  <path d={diamond(i * col + 18, 446)} className="fill-signal" />
                  <Lines lines={wrap(s.stuck, 19)} x={i * col + 32} y={451} size={16} weight={600} className="fill-signal" />
                </g>
              )}
            </g>
          );
        })}
        <text x={12} y={312} fontSize={16} className="fill-stone">{chart.remainingLabel}</text>
        <line x1={0} x2={1200} y1={420} y2={420} className="stroke-line/30" />
      </svg>

      <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={chart.alt} className={narrowSvg}>
        <text x={360} y={16} fontSize={12.5} textAnchor="end" className="fill-stone">{chart.emotionLabel}</text>
        {[1, 2, 3, 4, 5].map((e) => (
          <g key={e}>
            <text x={nx(e)} y={38} fontSize={12.5} textAnchor="middle" className="fill-stone">{e}</text>
            <line x1={nx(e)} x2={nx(e)} y1={46} y2={height} className="stroke-line/10" />
          </g>
        ))}
        {rows.map(({ s, y, h }) => (
          <g key={s.label}>
            {on(s) && <rect x={0} y={y} width={360} height={h} rx={4} className={`${forestFill} opacity-[0.09]`} />}
            <line x1={0} x2={360} y1={y} y2={y} className="stroke-line/15" />
          </g>
        ))}
        <polyline points={rows.map(({ s, y }) => `${nx(s.emotion)},${y + 34}`).join(" ")} fill="none" strokeWidth={2} className="draw-fade stroke-paper/50" style={step(2)} />
        {rows.map(({ s, y, doing, stuck }, i) => {
          const barY = y + 48 + doing.length * 19;
          return (
            <g key={s.label}>
              <text x={8} y={y + 25} fontSize={16} fontWeight={600} className={on(s) ? forestFill : "fill-paper"}>{s.label}</text>
              <Lines lines={doing} x={8} y={y + 47} size={13.5} className="fill-stone" />
              <g className="draw-fade" style={step(i + 2)}>
                <Point x={nx(s.emotion)} y={y + 34} on={on(s)} />
              </g>
              <rect x={8} y={barY - 8} width={s.remaining * 1.5} height={10} rx={2} className={`draw-x ${on(s) ? forestFill : "fill-paper opacity-25"}`} style={step(i)} />
              <text x={16 + s.remaining * 1.5} y={barY + 2} fontSize={14} fontWeight={600} className="fill-paper">{s.remaining}</text>
              {stuck.length > 0 && (
                <>
                  <path d={diamond(14, barY + 24)} className="fill-signal" />
                  <Lines lines={stuck} x={28} y={barY + 29} size={13.5} weight={600} className="fill-signal" />
                </>
              )}
            </g>
          );
        })}
      </svg>
      <p className="mt-3 text-sm text-stone lg:hidden" aria-hidden>Bars: {chart.remainingLabel.toLowerCase()}</p>
    </ChartFigure>
  );
}
