import { ChartFigure, step } from "./frame";
import type { PersonalityChart as Data } from "@/content/stories/define";

export function PersonalityChart({ chart, className }: { chart: Data; className?: string }) {
  return (
    <ChartFigure chart={chart} className={className} data={null}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ul aria-label={chart.alt} className="space-y-6">
          {chart.sliders.map((s, i) => (
            // labels sit above the track on phones and at its two ends from sm up
            <li key={s.left} className="grid grid-cols-2 items-center gap-x-3 gap-y-1 sm:grid-cols-[5.5rem_1fr_5.5rem]">
              <span className={`text-sm sm:text-end ${s.value < 50 ? "font-semibold" : "text-stone"}`}>{s.left}</span>
              <span className={`text-end text-sm sm:order-3 sm:text-start ${s.value > 50 ? "font-semibold" : "text-stone"}`}>{s.right}</span>
              <span aria-hidden className="relative col-span-2 mx-2 h-4 sm:order-2 sm:col-span-1">
                <span className="absolute inset-x-0 top-1/2 h-px bg-line/30" />
                <span className="absolute start-1/2 top-1 h-2 w-px bg-line/30" />
                <span className="draw-fade absolute top-0 -ms-2 size-4 rounded-full bg-[var(--color-logo-ring)]" style={{ ...step(i * 2), insetInlineStart: `${s.value}%` }} />
              </span>
              <span className="sr-only">{`${s.value} of 100 from ${s.left} to ${s.right}`}</span>
            </li>
          ))}
        </ul>

        <table className="w-full table-fixed border-collapse self-start text-start">
          <thead>
            <tr className="border-b border-line/25">
              <th scope="col" className="caption-mono pb-2 text-start font-normal uppercase text-stone">{chart.pairLabels.are}</th>
              <th scope="col" className="caption-mono pb-2 ps-3 text-start font-normal uppercase text-stone">{chart.pairLabels.not}</th>
            </tr>
          </thead>
          <tbody>
            {chart.pairs.map((p, i) => (
              <tr key={p.are} className={`draw-fade border-b border-line/10 ${p.are === chart.highlight ? "bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : ""}`} style={step(i)}>
                <td className="px-1 py-3 align-top font-semibold">{p.are}</td>
                <td className="py-3 ps-3 align-top text-paper/75">{p.not}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartFigure>
  );
}
