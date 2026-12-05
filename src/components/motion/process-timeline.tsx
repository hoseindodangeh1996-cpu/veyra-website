"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Step = { title: string; text: string };

/**
 * Scroll-based brand-building story. A progress line is scrubbed by
 * ScrollTrigger; the active stage drives the large sticky counter.
 * Without JS / with reduced motion, it is a plain readable ordered list.
 */
export function ProcessTimeline({ steps, eyebrow, title, intro }: { steps: Step[]; eyebrow: string; title: string; intro: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-progress]",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 60%", end: "bottom 60%", scrub: 0.6 } },
      );
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const n = String(active + 1).padStart(2, "0");

  return (
    <div ref={root} className="container-x grid gap-16 py-28 md:grid-cols-12 md:py-40">
      <div className="md:col-span-5">
        <div className="md:sticky md:top-32">
          <p data-reveal className="eyebrow mb-6">{eyebrow}</p>
          <h2 data-reveal className="font-display text-[length:var(--text-title)] font-medium leading-[1.05] tracking-[-0.03em] text-balance">{title}</h2>
          <p data-reveal className="mt-6 max-w-md text-lg text-paper/60">{intro}</p>
          <div className="mt-12 hidden items-end gap-4 md:flex" aria-hidden>
            <span key={n} className="font-display page-in text-[9rem] font-bold leading-none tracking-[-0.06em] text-signal">{n}</span>
            <span className="mb-5 text-sm uppercase tracking-[0.16em] text-paper/50">/ 06 — {steps[active]?.title}</span>
          </div>
        </div>
      </div>

      <ol data-steps className="relative md:col-span-7">
        <span aria-hidden className="absolute start-[1.15rem] top-0 h-full w-px bg-line/10" />
        <span aria-hidden data-progress className="absolute start-[1.15rem] top-0 h-full w-px origin-top bg-signal" />
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-step
            className={`relative ps-16 pb-20 transition-opacity duration-500 last:pb-0 ${i === active ? "opacity-100" : "opacity-100 md:opacity-45"}`}
          >
            <span
              aria-hidden
              className={`absolute start-0 top-1 grid size-[2.3rem] place-items-center border text-[0.7rem] font-medium transition-colors duration-500 ${
                i <= active ? "border-signal bg-signal text-ink" : "border-line/20 bg-ink text-paper/60"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-3xl font-medium tracking-[-0.02em] md:text-5xl">{s.title}</h3>
            <p className="mt-4 max-w-md text-lg text-paper/65">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
