import { ChartFigure, step } from "./frame";
import type { PersonasChart as Data } from "@/content/stories/discover";

const fields = ["need", "trigger", "objection", "looks"] as const;

export function PersonasChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ul aria-label={chart.alt} className="grid gap-4 lg:grid-cols-3">
        {chart.cards.map((card, i) => {
          const on = card.name === chart.highlight;
          return (
            <li key={card.name} className="draw-fade" style={step(i * 2)}>
              <div className={`h-full rounded border border-line/15 border-t-[3px] p-5 ${on ? "border-t-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : "border-t-stone"}`}>
                <p className="font-display text-xl font-semibold tracking-[-0.01em]">{card.name}</p>
                <p className="mt-1 text-sm text-stone">{card.who}</p>
                <dl className="mt-4">
                  {fields.map((f) => (
                    <div key={f} className="border-t border-line/15 py-3 last:pb-0">
                      <dt className="caption-mono uppercase text-stone">{chart.labels[f]}</dt>
                      <dd className="mt-1 text-[0.95rem] leading-snug">{card[f]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          );
        })}
      </ul>
    </ChartFigure>
  );
}
