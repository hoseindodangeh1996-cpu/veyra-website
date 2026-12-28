import type { ReactNode } from "react";

/**
 * Shared pieces of the SVG charts. All server components: the draw-in reuses the
 * global [data-reveal] observer (see "Chart draw-in" in globals.css), so charts
 * are complete without JS or with reduced motion.
 */

/** Theme-aware brand green: deep forest on ivory, a brighter forest on dark. */
export const forestFill = "fill-[var(--color-logo-ring)]";

export function ChartFigure({
  chart,
  legend,
  data,
  children,
  className = "",
}: {
  chart: { title: string; caption: string; note: string };
  legend?: ReactNode;
  /** visually hidden text version of the chart */
  data: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure data-reveal className={className}>
      <p className="font-display text-xl font-semibold tracking-[-0.01em] text-balance">{chart.title}</p>
      <div className="mt-6 border-t border-line/15 pt-6">{children}</div>
      {legend}
      <div className="sr-only">{data}</div>
      <figcaption className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line/15 pt-3 text-stone">
        <span className="caption-mono">{chart.caption}</span>
        <span className="caption-mono uppercase">{chart.note}</span>
      </figcaption>
    </figure>
  );
}

/** A chart drawn twice: a wide layout from lg up and a stacked one for phones and tablets. */
export const wideSvg = "hidden h-auto w-full lg:block";
export const narrowSvg = "mx-auto block h-auto w-full max-w-[30rem] lg:hidden";

/** SVG has no line wrapping: break by character count. */
export function wrap(text: string, max: number) {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

export function Lines({ lines, x, y, size, leading = 1.4, className = "fill-paper", anchor, weight }: {
  lines: string[];
  x: number;
  y: number;
  size: number;
  leading?: number;
  className?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} textAnchor={anchor} className={className}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i ? size * leading : 0}>{line}</tspan>
      ))}
    </text>
  );
}

/** Stagger index for the draw-in. */
export const step = (i: number) => ({ ["--i" as string]: i });
