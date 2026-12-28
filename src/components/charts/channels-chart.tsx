import { ChartFigure, Lines, forestFill, narrowSvg, step, wideSvg, wrap } from "./frame";
import type { ChannelsChart as Data } from "@/content/stories/grow";

/** 3 = filled dot, 2 = half dot, 1 = ring. */
function Dot({ value, x, y, on }: { value: number; x: number; y: number; on: boolean }) {
  const fill = on ? forestFill : "fill-stone";
  const stroke = on ? "stroke-[var(--color-logo-ring)]" : "stroke-stone";
  return (
    <>
      <circle cx={x} cy={y} r={10} strokeWidth={1.5} className={`${stroke} ${value === 3 ? fill : "fill-transparent"}`} />
      {value === 2 && <path d={`M${x} ${y - 10}a10 10 0 0 0 0 20z`} className={fill} />}
    </>
  );
}

export function ChannelsChart({ chart, className }: { chart: Data; className?: string }) {
  const focus = chart.columns.findIndex((c) => chart.highlight.endsWith(c));
  const names = { 3: "Main", 2: "Support", 1: "Optional" } as Record<number, string>;

  return (
    <ChartFigure
      chart={chart}
      className={className}
      legend={
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-hidden>
          {([3, 2, 1] as const).map((v) => (
            <li key={v} className="flex items-center gap-2 text-sm text-paper/75">
              <svg viewBox="0 0 24 24" className="size-4"><Dot value={v} x={12} y={12} on={false} /></svg>
              {chart.legend[v]}
            </li>
          ))}
        </ul>
      }
      data={
        <table>
          <thead>
            <tr><th>Channel</th>{chart.columns.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {chart.rows.map((r) => (
              <tr key={r.label}>
                <th>{r.label}</th>
                {r.values.map((v, i) => <td key={i}>{names[v]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      }
    >
      <svg viewBox="0 0 900 392" role="img" aria-label={chart.alt} className={wideSvg}>
        <rect x={260 + focus * 160} y={0} width={160} height={392} rx={4} className={`${forestFill} opacity-[0.09]`} />
        {chart.columns.map((c, i) => (
          <text key={c} x={340 + i * 160} y={32} fontSize={16} fontWeight={i === focus ? 700 : 500} textAnchor="middle" className="fill-paper">{c}</text>
        ))}
        {chart.rows.map((r, n) => {
          const y = 56 + n * 56;
          return (
            <g key={r.label} className="draw-fade" style={step(n)}>
              <line x1={0} x2={900} y1={y} y2={y} className="stroke-line/15" />
              <text x={0} y={y + 34} fontSize={17} className="fill-paper">{r.label}</text>
              {r.values.map((v, i) => <Dot key={i} value={v} x={340 + i * 160} y={y + 28} on={i === focus} />)}
            </g>
          );
        })}
      </svg>

      <svg viewBox="0 0 360 448" role="img" aria-label={chart.alt} className={narrowSvg}>
        <rect x={focus * 90} y={0} width={90} height={448} rx={4} className={`${forestFill} opacity-[0.09]`} />
        {chart.columns.map((c, i) => (
          <Lines key={c} lines={wrap(c, 10)} x={45 + i * 90} y={20} size={13} leading={1.25} anchor="middle" weight={i === focus ? 700 : 500} />
        ))}
        {chart.rows.map((r, n) => {
          const y = 52 + n * 66;
          return (
            <g key={r.label} className="draw-fade" style={step(n)}>
              <line x1={0} x2={360} y1={y} y2={y} className="stroke-line/15" />
              <text x={6} y={y + 22} fontSize={14} fontWeight={500} className="fill-paper">{r.label}</text>
              {r.values.map((v, i) => <Dot key={i} value={v} x={45 + i * 90} y={y + 46} on={i === focus} />)}
            </g>
          );
        })}
      </svg>
    </ChartFigure>
  );
}
