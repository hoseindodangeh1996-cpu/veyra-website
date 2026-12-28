import { ChartFigure, step } from "./frame";
import type { CanvasChart as Data } from "@/content/stories/define";

function Side({ who, title, items, className }: { who: string; title: string; items: string[]; className: string }) {
  return (
    <div className={`rounded border border-line/15 p-5 ${className}`}>
      <p className="caption-mono uppercase text-stone">{who}</p>
      <p className="mt-1 font-display text-lg font-semibold tracking-[-0.01em]">{title}</p>
      <ul className="mt-3 text-[0.95rem] leading-snug">
        {items.map((item) => (
          <li key={item} className="border-t border-line/10 py-2 last:pb-0">{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Value proposition canvas: each row pairs the customer's side with the offer that answers it. */
export function CanvasChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ol aria-label={chart.alt} className="space-y-8 lg:space-y-4">
        {chart.rows.map((r, i) => {
          const on = r.customerTitle === chart.highlight;
          return (
            <li key={r.customerTitle} className="draw-fade grid items-stretch lg:grid-cols-[1fr_4rem_1fr]" style={step(i * 2)}>
              <Side who={chart.customerLabel} title={r.customerTitle} items={r.customer} className={on ? "border-t-[3px] border-t-signal" : "border-t-[3px] border-t-stone"} />
              {/* connector: down on phones, across on wide screens */}
              <span aria-hidden className="flex items-center justify-center">
                <span className="h-6 w-px bg-[var(--color-logo-ring)] lg:h-px lg:w-full" />
              </span>
              <Side who={chart.offerLabel} title={r.offerTitle} items={r.offer} className="border-t-[3px] border-t-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_9%,transparent)]" />
            </li>
          );
        })}
      </ol>
    </ChartFigure>
  );
}
