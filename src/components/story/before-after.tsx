"use client";

import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { asset } from "@/lib/asset";
import type { BeforeAfter as Pair } from "@/content/stories/media";

const clamp = (v: number) => Math.min(100, Math.max(0, v));
const pill = "pointer-events-none absolute top-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-white";

/** Comparison slider: drag, touch or arrow keys. Several pairs get a row of thumbnails. */
export function BeforeAfter({ items }: { items: Pair[] }) {
  const [current, setCurrent] = useState(0);
  const [value, setValue] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const nudge = useRef(0);
  const dragging = useRef(false);
  const pair = items[current];

  const stopNudge = () => cancelAnimationFrame(nudge.current);
  const set = (v: number) => {
    stopNudge();
    setValue(clamp(v));
  };

  // one gentle sway of the handle the first time it is seen
  useEffect(() => {
    const el = frame.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1600);
          setValue(50 + Math.sin(t * Math.PI * 2) * 9 * (1 - t * 0.3));
          if (t < 1) nudge.current = requestAnimationFrame(tick);
          else setValue(50);
        };
        nudge.current = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(nudge.current);
    };
  }, []);

  const fromPointer = (e: PointerEvent) => {
    const box = frame.current!.getBoundingClientRect();
    set(((e.clientX - box.left) / box.width) * 100);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowLeft: value - 5, ArrowDown: value - 5, ArrowRight: value + 5, ArrowUp: value + 5, PageDown: value - 20, PageUp: value + 20, Home: 0, End: 100 };
    if (!(e.key in steps)) return;
    e.preventDefault();
    set(steps[e.key]);
  };

  return (
    <div className="mx-auto max-w-2xl" dir="ltr">
      <div
        ref={frame}
        // pan-y: a vertical swipe still scrolls the page, a horizontal one moves the divider
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden border border-line/15 bg-ink-2"
        style={{ aspectRatio: `${pair.w} / ${pair.h}` }}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <Image src={asset(pair.after)} alt={`After: ${pair.alt}`} fill sizes="(min-width: 768px) 672px, 100vw" className="object-cover" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Image src={asset(pair.before)} alt={`Before: ${pair.alt}`} fill sizes="(min-width: 768px) 672px, 100vw" className="object-cover" draggable={false} />
        </div>
        <span className={`${pill} left-3`}>Before</span>
        <span className={`${pill} right-3`}>After</span>
        <div className="absolute inset-y-0 w-0" style={{ left: `${value}%` }}>
          <span aria-hidden className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_8px_rgb(0_0_0/0.45)]" />
          <div
            role="slider"
            tabIndex={0}
            aria-label={`Compare before and after: ${pair.label}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(value)}
            aria-valuetext={`${Math.round(value)}% before`}
            onKeyDown={onKeyDown}
            className="absolute top-1/2 -left-6 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white text-charcoal shadow-[0_2px_14px_rgb(0_0_0/0.35)]"
          >
            <MoveHorizontal className="size-5" aria-hidden />
          </div>
        </div>
      </div>

      {items.length > 1 ? (
        <ul className="mt-4 grid grid-cols-4 gap-2 md:gap-3">
          {items.map((item, i) => (
            <li key={item.label}>
              <button
                type="button"
                aria-pressed={i === current}
                onClick={() => {
                  setCurrent(i);
                  set(50);
                }}
                className={`flex h-full w-full cursor-pointer flex-col items-center gap-1.5 border p-1.5 ${i === current ? "border-[var(--color-logo-ring)] bg-[color-mix(in_oklab,var(--color-logo-ring)_10%,transparent)]" : "border-line/15 hover:border-line/40"}`}
              >
                <span className="relative block w-full" style={{ aspectRatio: `${item.w} / ${item.h}` }}>
                  <Image src={asset(item.after)} alt="" fill sizes="160px" className="object-cover" />
                </span>
                <span className="text-xs leading-tight md:text-sm">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="caption-mono mt-3 text-stone">{pair.label}</p>
      )}
    </div>
  );
}
