import { ChartFigure, step } from "./frame";
import type { ShootdayChart as Data } from "@/content/stories/produce";

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

/** Vertical day schedule: block height follows duration. */
export function ShootdayChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <ol aria-label={chart.alt} className="space-y-1">
        {chart.blocks.map((b, i) => {
          const on = b.name === chart.highlight;
          const tone =
            b.kind === "break"
              ? "border border-dashed border-stone text-stone"
              : on
                ? "border-s-4 border-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_14%,transparent)]"
                : "border-s-4 border-stone bg-paper/[0.05]";
          return (
            <li key={b.start} className="draw-fade grid grid-cols-[3.25rem_1fr] gap-x-4" style={{ ...step(i), minHeight: `${(minutes(b.end) - minutes(b.start)) * 1.1}px` }}>
              <p className="text-sm tabular-nums text-stone">
                <time className="block text-paper">{b.start}</time>
                <span className="sr-only"> to </span>
                <time className="sr-only">{b.end}</time>
              </p>
              <div className={`flex flex-col justify-center rounded px-4 py-2 sm:flex-row sm:items-center sm:justify-start sm:gap-4 ${tone}`}>
                <p className="font-display font-semibold sm:w-52 sm:shrink-0">{b.name}</p>
                <p className="text-sm">{b.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p aria-hidden className="mt-1 text-sm tabular-nums">{chart.blocks[chart.blocks.length - 1].end}</p>
    </ChartFigure>
  );
}
