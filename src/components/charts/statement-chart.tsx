import { ChartFigure, step } from "./frame";
import type { StatementChart as Data } from "@/content/stories/define";

/** The positioning sentence, one slot per line: fixed words on the left, the choice and its blank's name beside them. */
export function StatementChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ol aria-label={chart.alt}>
        {chart.slots.map((s, i) => {
          const on = s.blank === chart.highlight;
          return (
            <li key={s.blank} className="grid gap-x-6 gap-y-1 border-b border-line/10 py-4 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[7rem_1fr] sm:items-baseline">
              <span className="font-serif text-xl italic text-stone">{s.lead}</span>
              <div className="draw-fade min-w-0" style={step(i)}>
                <p className="font-display text-xl font-semibold leading-relaxed tracking-[-0.01em] md:text-2xl">
                  <span className={`box-decoration-clone border-b-2 px-1 ${on ? "border-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_16%,transparent)]" : "border-signal/70"}`}>{s.filled}</span>
                </p>
                <p className="caption-mono mt-1 px-1 uppercase text-stone">{s.blank}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </ChartFigure>
  );
}
