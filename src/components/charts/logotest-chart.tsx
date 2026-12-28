import { ChartFigure, step } from "./frame";
import type { LogotestChart as Data } from "@/content/stories/design";

type Row = Data["rows"][number];

/** A neutral placeholder mark: a ring and a bean shape, plus a bar standing in for the name. */
function Mark({ full, size, color }: { full: boolean; size: number; color: string }) {
  return (
    <svg viewBox={full ? "0 0 62 24" : "0 0 24 24"} width={full ? (size * 62) / 24 : size} height={size} fill={color}>
      <circle cx="12" cy="12" r="10" fill="none" stroke={color} strokeWidth="3" />
      <ellipse cx="12" cy="12" rx="3.5" ry="5.5" transform="rotate(35 12 12)" />
      {full && (
        <>
          <rect x="28" y="6" width="34" height="5" />
          <rect x="28" y="15" width="24" height="3" />
        </>
      )}
    </svg>
  );
}

/** Stand-ins for the example brand's surfaces: cream, green and a busy photograph. */
const surfaces = [
  { bg: "#F6F0E6", ink: "#33241C" },
  { bg: "#2F5B47", ink: "#F6F0E6" },
  { bg: "#8d8578", ink: "#5a5248" },
];

const busy = (
  <svg aria-hidden viewBox="0 0 90 48" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
    <circle cx="14" cy="12" r="17" fill="#c9bfae" />
    <circle cx="44" cy="38" r="20" fill="#4d4034" />
    <circle cx="68" cy="10" r="14" fill="#5d6b53" />
    <circle cx="84" cy="38" r="16" fill="#d8c7a8" />
    <circle cx="32" cy="6" r="8" fill="#3b332b" />
    <path d="M0 40L90 8" stroke="#e9e2d6" strokeWidth="4" />
  </svg>
);

function Cell({ row, i, result, chart }: { row: Row; i: number; result: "pass" | "fail"; chart: Data }) {
  const surface = surfaces[i % surfaces.length];
  const full = row.label.startsWith("Full");
  const patch = row.label.includes("patch");
  const size = row.size === "16 px" ? 12 : row.size === "40 px" ? (full ? 9 : 22) : row.size === "8 cm" ? 18 : 22;
  const pass = result === "pass";
  return (
    <>
      <span aria-hidden className="relative grid h-12 place-items-center overflow-hidden rounded border border-line/15" style={{ background: surface.bg }}>
        {i === 2 && busy}
        <span className={`relative grid place-items-center ${patch ? "rounded-sm p-1.5" : ""}`} style={patch ? { background: surfaces[0].bg } : undefined}>
          <Mark full={full} size={size} color={patch ? surfaces[0].ink : i === 2 ? "#3b332b" : surface.ink} />
        </span>
      </span>
      <span className={`mt-1 block text-center text-xs font-semibold ${pass ? "text-[var(--color-logo-ring)]" : "text-signal"}`}>
        <span aria-hidden>{pass ? "✓ " : "✕ "}</span>
        {pass ? chart.passLabel : chart.failLabel}
      </span>
    </>
  );
}

export function LogotestChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <table aria-label={chart.alt} className="w-full table-fixed border-collapse text-sm">
        <thead>
          <tr>
            <th scope="col" className="caption-mono w-[31%] pb-3 text-start align-bottom font-normal uppercase text-stone">{chart.cornerLabel}</th>
            {chart.backgrounds.map((b) => (
              <th key={b} scope="col" className="px-1 pb-3 text-center align-bottom font-semibold">{b}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row, n) => {
            const on = row.label === chart.highlight;
            return (
              <tr key={row.label} className={`draw-fade border-t border-line/15 ${on ? "bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : ""}`} style={step(n)}>
                <th scope="row" className="py-3 pe-2 text-start font-medium">
                  {row.label}
                  <span className="block font-normal text-stone">{row.size}</span>
                </th>
                {row.results.map((result, i) => (
                  <td key={i} className="px-1 py-3 sm:px-3">
                    <Cell row={row} i={i} result={result} chart={chart} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </ChartFigure>
  );
}
