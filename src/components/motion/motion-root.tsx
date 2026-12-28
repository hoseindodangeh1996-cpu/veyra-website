"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Global, lightweight motion layer:
 *  - reveals [data-reveal] elements on scroll (IntersectionObserver, no library)
 *  - subtle cursor follower on fine pointers only
 * Content is visible without JS; .motion-ok on <html> opts into animation.
 */
export function MotionRoot() {
  const pathname = usePathname();
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion-ok")) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (watched.get(e.target) ?? (e.target as HTMLElement)).dataset.in = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    // A "clip" element is fully clipped until revealed, which the observer counts as
    // never visible, so its parent is watched instead.
    const watched = new Map<Element, HTMLElement>();
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const target = el.dataset.reveal === "clip" ? (el.parentElement ?? el) : el;
        watched.set(target, el);
        io.observe(target);
      });
    };
    scan();
    // Parts of a page can stream in after this runs (and client navigations swap
    // content in place), so pick up [data-reveal] elements added later as well.
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => { queued = 0; scan(); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(queued);
    };
  }, [pathname]);

  useEffect(() => {
    const el = dot.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches || !document.documentElement.classList.contains("motion-ok")) return;
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, scale = 1, s = 1;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      scale = t?.closest("a,button,[data-cursor]") ? 3.2 : 1;
    };
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      s += (scale - s) * 0.15;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${s})`;
      raf = requestAnimationFrame(tick);
    };
    el.style.opacity = "1";
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] size-3 rounded-full bg-signal opacity-0 mix-blend-difference"
      style={{ willChange: "transform" }}
    />
  );
}
