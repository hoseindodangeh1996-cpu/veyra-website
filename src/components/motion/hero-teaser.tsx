"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

type Slide = { src: string; alt: string; tag: string; line: string };

const DURATION = 5000;

/**
 * Cinematic studio teaser: full-bleed photos cross-fade with a slow Ken Burns
 * push while the "now in the studio" card names each tool. Auto-plays only when
 * motion is allowed; always has a pause control (WCAG 2.2.2).
 */
export function HeroTeaser({
  slides,
  labels,
  sampleLabel,
  framed = false,
}: {
  slides: Slide[];
  labels: { label: string; pause: string; play: string };
  sampleLabel: string;
  /** Inside an image frame (editorial hero): no text over the photo, so only a light grade. */
  framed?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Start autoplay only when the user allows motion.
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setPlaying(ok), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [playing, index, slides.length]);

  const current = slides[index];

  return (
    <div className="absolute inset-0" aria-roledescription="carousel" aria-label={labels.label}>
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover ${i === index && playing ? "animate-[kenburns_7s_ease-out_both]" : ""}`}
          />
        </div>
      ))}

      {/* grading */}
      {framed ? (
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
      ) : (
        <>
          <div aria-hidden className="absolute inset-0 bg-ink/45" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10 rtl:bg-gradient-to-l" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
        </>
      )}

      {/* Now-in-the-studio card */}
      <div className={`absolute z-10 hidden w-[22rem] border border-line/15 bg-ink/85 p-5 md:block ${framed ? "bottom-6 end-6" : "bottom-24 end-[var(--gutter)]"}`}>
        <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em] text-paper/60">
          <span className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-signal motion-reduce:animate-none" /> {labels.label}
          </span>
          <span dir="ltr">
            {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
        <p key={current.tag} className="page-in mt-4 font-display text-3xl font-medium tracking-[-0.02em]">{current.tag}</p>
        <p key={current.line} className="page-in mt-2 text-sm text-paper/70" aria-live={playing ? "off" : "polite"}>{current.line}</p>
        <div className="mt-5 flex items-center gap-3">
          <div className="flex flex-1 gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.tag}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={s.tag}
                aria-current={i === index}
                className="relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden bg-line/20">
                  <span
                    key={`${index}-${playing}`}
                    className={`absolute inset-y-0 start-0 bg-signal ${
                      i < index ? "w-full" : i === index ? (playing ? "w-full origin-left animate-[progress_5s_linear_both] rtl:origin-right" : "w-1/2") : "w-0"
                    }`}
                  />
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? labels.pause : labels.play}
            className="grid size-8 place-items-center border border-line/20 hover:border-signal"
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </button>
        </div>
        <p className="mt-3 text-[0.6rem] uppercase tracking-[0.14em] text-paper/35">{sampleLabel}</p>
      </div>
    </div>
  );
}
