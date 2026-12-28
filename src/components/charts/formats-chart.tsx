import { ChartFigure, step } from "./frame";
import type { FormatsChart as Data } from "@/content/stories/produce";

/** Frames drawn to their real proportions, standing on a common baseline. */
export function FormatsChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ul aria-label={chart.alt} className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3">
        {chart.items.map((f, i) => {
          const on = f.channel === chart.highlight;
          return (
            <li key={f.channel} className="draw-fade flex flex-col" style={step(i)}>
              <div className="flex h-44 items-end justify-center lg:h-52">
                <span
                  aria-hidden
                  className={`grid place-items-center rounded border font-display text-lg font-semibold tabular-nums ${f.h > f.w ? "h-full" : f.h === f.w ? "w-32 lg:w-40" : "w-full max-w-60"} ${on ? "border-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_16%,transparent)]" : "border-stone bg-paper/[0.05]"}`}
                  style={{ aspectRatio: `${f.w} / ${f.h}` }}
                >
                  {f.ratio}
                </span>
              </div>
              <div className="mt-3 border-t border-line/15 pt-2 text-center">
                <p className="font-semibold">{f.channel}</p>
                <p className="text-sm text-stone">
                  <span className="sr-only">{f.ratio}, </span>
                  {f.kind} · {f.length}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </ChartFigure>
  );
}
