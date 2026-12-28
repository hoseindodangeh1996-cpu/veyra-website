import { ChartFigure, step } from "./frame";
import type { TypescaleChart as Data } from "@/content/stories/design";

/** Specimen: every sample is set at its real size. */
export function TypescaleChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ul aria-label={chart.alt}>
        {chart.steps.map((s, i) => {
          const on = s.name === chart.highlight;
          return (
            <li
              key={s.name}
              className={`draw-fade grid gap-x-6 gap-y-1 border-b border-line/10 px-2 py-4 sm:grid-cols-[13rem_1fr] sm:items-baseline ${on ? "bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : ""}`}
              style={step(i)}
            >
              <p className="text-sm sm:order-1">
                <span className="font-semibold">{s.name}</span>
                <span className="ms-2 tabular-nums text-stone">{s.px} {chart.unit}</span>
                <span className="block text-stone">{s.use}</span>
              </p>
              <p className={`min-w-0 leading-tight sm:order-2 ${s.serif ? "font-serif font-semibold" : ""}`} style={{ fontSize: s.px }}>{s.sample}</p>
            </li>
          );
        })}
      </ul>
    </ChartFigure>
  );
}
