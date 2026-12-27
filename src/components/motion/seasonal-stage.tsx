"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { seasonFor, seasonIds, seasonStyles, type SeasonId } from "@/content/seasons";

/**
 * Quiet backdrop for the homepage orbit: a soft two-tone glow on the ivory page,
 * tinted by the season, plus sparse muted snow in winter / Christmas.
 */
export function SeasonalStage({ children }: { children: ReactNode }) {
  const [season, setSeason] = useState<SeasonId | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("season");
    const id = window.setTimeout(() => setSeason(q && (seasonIds as string[]).includes(q) ? (q as SeasonId) : seasonFor(new Date())), 0);
    return () => window.clearTimeout(id);
  }, []);

  const style = season ? seasonStyles[season] : null;

  return (
    <div className="relative" data-season={season ?? undefined}>
      <div aria-hidden className="pointer-events-none absolute -inset-x-[var(--gutter)] -inset-y-10 overflow-hidden">
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: style ? 1 : 0,
            background: style
              ? `radial-gradient(38% 55% at 50% 50%, ${style.glow[0]}, transparent 72%), radial-gradient(30% 45% at 78% 30%, ${style.glow[1]}, transparent 70%), radial-gradient(30% 45% at 22% 70%, ${style.glow[1]}, transparent 70%)`
              : undefined,
          }}
        />
        {style?.snow && <Snowfall density={style.snow.density} color={style.snow.color} />}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/* ---------- sparse, slow snow (pauses off screen; static with reduced motion) ---------- */
function Snowfall({ density, color }: { density: number; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true, last = performance.now();

    type Flake = { x: number; y: number; r: number; vy: number; amp: number; phase: number; a: number };
    let flakes: Flake[] = [];
    const make = (y?: number): Flake => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.8 + Math.random() * 1.6,
      vy: 10 + Math.random() * 18,
      amp: 6 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      a: 0.25 + Math.random() * 0.35,
    });

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.round(density * Math.min(1.3, w / 1200)) }, () => make());
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        ctx.fillStyle = `rgb(${color} / ${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(t / 2200 + f.phase) * f.amp, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        for (const f of flakes) {
          f.y += f.vy * dt;
          if (f.y - f.r > h) Object.assign(f, make(-4));
        }
        draw(now);
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw(0);
    else raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, color]);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_80%,transparent)]"
    />
  );
}
