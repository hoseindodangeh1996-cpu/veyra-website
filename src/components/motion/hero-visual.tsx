"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * "Brand construction" visual: a construction grid on which the PIXORA V-mark
 * draws itself, with the five disciplines orbiting it. Layers drift with the
 * pointer (GSAP quickTo). Pure SVG — no image assets required.
 */
export function HeroVisual({ labels }: { labels: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const setters = layers.map((layer) => ({
      depth: Number(layer.dataset.depth),
      x: gsap.quickTo(layer, "x", { duration: 1.2, ease: "power3.out" }),
      y: gsap.quickTo(layer, "y", { duration: 1.2, ease: "power3.out" }),
    }));
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setters.forEach((s) => { s.x(nx * s.depth); s.y(ny * s.depth); });
    };
    const ctx = gsap.context(() => {
      gsap.from("[data-orbit-label]", { opacity: 0, scale: 0.6, duration: 1, stagger: 0.12, delay: 1.1, ease: "expo.out" });
    }, el);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); ctx.revert(); };
  }, []);

  const r = 210;
  return (
    <div ref={root} className="relative aspect-square w-full max-w-[38rem]" aria-hidden>
      {/* Layer 1: construction grid */}
      <div data-depth="14" className="absolute inset-0">
        <svg viewBox="0 0 600 600" className="h-full w-full text-line/10">
          {Array.from({ length: 13 }).map((_, i) => (
            <g key={i}>
              <line x1={i * 50} y1="0" x2={i * 50} y2="600" stroke="currentColor" strokeWidth="0.6" />
              <line x1="0" y1={i * 50} x2="600" y2={i * 50} stroke="currentColor" strokeWidth="0.6" />
            </g>
          ))}
          <circle cx="300" cy="300" r={r} fill="none" stroke="currentColor" strokeDasharray="2 6" />
          <circle cx="300" cy="300" r="140" fill="none" stroke="currentColor" />
          <line x1="0" y1="0" x2="600" y2="600" stroke="currentColor" strokeWidth="0.6" />
          <line x1="600" y1="0" x2="0" y2="600" stroke="currentColor" strokeWidth="0.6" />
        </svg>
      </div>

      {/* Layer 2: glow */}
      <div data-depth="30" className="absolute inset-[18%] rounded-full bg-signal/25 blur-[90px]" />

      {/* Layer 3: the V mark drawing itself */}
      <div data-depth="-22" className="absolute inset-0">
        <svg viewBox="0 0 600 600" className="h-full w-full">
          <path
            d="M170 170 L300 440 L430 170"
            fill="none"
            stroke="var(--color-paper)"
            strokeWidth="26"
            strokeLinejoin="miter"
            style={{ strokeDasharray: 640, strokeDashoffset: 640, animation: "draw 1.8s var(--ease-out-expo) .3s forwards" }}
          />
          <path
            d="M240 170 L300 300 L360 170"
            fill="none"
            stroke="var(--color-signal)"
            strokeWidth="26"
            style={{ strokeDasharray: 300, strokeDashoffset: 300, animation: "draw 1.4s var(--ease-out-expo) .9s forwards" }}
          />
          {[[170, 170], [430, 170], [300, 440], [240, 170], [360, 170]].map(([x, y], i) => (
            <rect key={i} x={x - 5} y={y - 5} width="10" height="10" fill="none" stroke="var(--color-signal)" strokeWidth="1.2" />
          ))}
        </svg>
      </div>

      {/* Layer 4: orbiting discipline labels */}
      <div data-depth="40" className="absolute inset-0">
        <div className="absolute inset-0 animate-[spin_80s_linear_infinite] motion-reduce:animate-none">
          {labels.map((label, i) => {
            const a = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + (Math.cos(a) * r * 100) / 600;
            const y = 50 + (Math.sin(a) * r * 100) / 600;
            return (
              <span
                key={label}
                data-orbit-label
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span className="block animate-[spin_80s_linear_infinite_reverse] whitespace-nowrap border border-line/15 bg-ink/80 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-paper/80 backdrop-blur motion-reduce:animate-none">
                  {label}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
