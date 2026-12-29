"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Camera, Code2, Compass, PenTool, Search, TrendingUp } from "lucide-react";
import type { ServiceSlug } from "@/content/services";
import Image from "next/image";
import { Mark } from "@/components/ui/logo";
import { asset } from "@/lib/asset";

type Step = { title: string; text: string };

/** One glass orb per brand-building stage: tint, icon and the service that delivers it. */
/** Small preview image per stage: sample stock photos are flagged, project screenshots are ours.
 *  `story` is a case-story page the orb opens instead of its service page. */
const stageMeta: { icon: typeof Search; tint: string; service: ServiceSlug; image: string; sample: boolean; story?: string; position?: string }[] = [
  { icon: Search, tint: "#0f3d29", service: "branding-design", image: "/work/discover/media/g2.webp", position: "center 28%", sample: false, story: "/blog/discover" },
  { icon: Compass, tint: "#a8823f", service: "branding-design", image: "/work/define/media/g3.webp", position: "center 22%", sample: false, story: "/blog/define" },
  { icon: PenTool, tint: "#5f726a", service: "branding-design", image: "/work/design/media/hero.webp", position: "center 41%", sample: false, story: "/blog/design" },
  { icon: Camera, tint: "#2b3533", service: "content-production", image: "/work/produce/media/g5.webp", position: "center 4%", sample: false, story: "/blog/produce" },
  { icon: Code2, tint: "#1f6b48", service: "web-software-development", image: "/work/develop/hostel-home.webp", sample: false, story: "/blog/develop" },
  { icon: TrendingUp, tint: "#8e6b30", service: "seo-digital-marketing", image: "/work/grow/media/g3.webp", position: "center 62%", sample: false, story: "/blog/grow" },
];

const SPEED = 0.07; // radians per second (~90 s per lap): calm, not busy
const RX = 0.41; // ellipse radius as a share of width
const RY = 0.36; // ellipse radius as a share of height

/**
 * Brand-building stages as glass orbs orbiting the PIXORA mark.
 * Motion is a single GPU transform per orb (no layout work, no CSS transitions
 * fighting the animation), and hovering eases the orbit to a stop instead of
 * freezing it. Hover / focus / first tap opens the orb into a full card.
 */
export function ProcessOrbit({
  lang,
  steps,
  serviceNames,
  label,
}: {
  lang: string;
  steps: Step[];
  serviceNames: Record<ServiceSlug, string>;
  label: string;
}) {
  const n = steps.length;
  const total = String(n).padStart(2, "0");
  const box = useRef<HTMLDivElement>(null);
  const orbs = useRef<(HTMLDivElement | null)[]>([]);
  const size = useRef({ w: 0, h: 0 });
  const angle = useRef(-Math.PI / 2);
  const activeRef = useRef<number | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const place = () => {
    const { w, h } = size.current;
    if (!w) return;
    orbs.current.forEach((el, i) => {
      if (!el) return;
      const a = angle.current + (i * Math.PI * 2) / n;
      const x = w / 2 + w * RX * Math.cos(a);
      const y = h / 2 + h * RY * Math.sin(a);
      const depth = (Math.sin(a) + 1) / 2; // 0 = back, 1 = front
      const isOpen = activeRef.current === i;
      const s = isOpen ? 1 : 0.86 + depth * 0.2;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${s.toFixed(4)})`;
      el.style.opacity = isOpen ? "1" : (0.82 + depth * 0.18).toFixed(3);
      el.style.zIndex = isOpen ? "50" : String(10 + Math.round(depth * 20));
      el.dataset.side = Math.cos(a) < -0.45 ? "start" : Math.cos(a) > 0.45 ? "end" : "center";
    });
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      size.current = { w: el.clientWidth, h: el.clientHeight };
      // switch from the server's %-based layout to transforms
      orbs.current.forEach((o) => {
        if (o) {
          o.style.left = "0px";
          o.style.top = "0px";
        }
      });
      place();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => ro.disconnect();

    let raf = 0;
    let last = performance.now();
    let velocity = SPEED;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // ease toward the target speed: smooth stop on hover, smooth restart after
      const target = activeRef.current === null ? SPEED : 0;
      velocity += (target - velocity) * Math.min(1, dt * 6);
      if (Math.abs(velocity) > 0.0005 || activeRef.current !== null) {
        angle.current += velocity * dt;
        place();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const open = (i: number | null) => {
    activeRef.current = i;
    setActive(i);
    place();
  };

  const onClick = (i: number) => (e: MouseEvent) => {
    // touch screens have no hover: first tap opens the card, second tap follows the link
    if (activeRef.current !== i && window.matchMedia("(hover: none)").matches) {
      e.preventDefault();
      open(i);
    }
  };

  return (
    <div
      ref={box}
      role="list"
      aria-label={label}
      className="relative mx-auto h-[24rem] w-full max-w-6xl sm:h-[26rem] md:h-[29rem]"
      onMouseLeave={() => open(null)}
    >
      {/* orbit lines */}
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-line" viewBox="0 0 100 100" preserveAspectRatio="none">
        <ellipse cx="50" cy="50" rx={RX * 100} ry={RY * 100} fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <ellipse cx="50" cy="50" rx={RX * 100 - 9} ry={RY * 100 - 9} fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* the centre the stages revolve around */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Mark className="size-14 md:size-16" />
      </div>

      {steps.map((step, i) => {
        const meta = stageMeta[i % stageMeta.length];
        const Icon = meta.icon;
        const isOpen = active === i;
        const num = String(i + 1).padStart(2, "0");
        // server / first paint: evenly spaced, starting at the top (replaced by transforms on mount)
        const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
        return (
          <div
            key={step.title}
            role="listitem"
            ref={(el) => {
              orbs.current[i] = el;
            }}
            className="group/ball absolute will-change-transform"
            style={{ left: `${50 + RX * 100 * Math.cos(a)}%`, top: `${50 + RY * 100 * Math.sin(a)}%`, transform: "translate(-50%, -50%)" }}
            onMouseEnter={() => open(i)}
            onFocus={() => open(i)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) open(null);
            }}
          >
            <Link
              href={`/${lang}${meta.story ?? `/services/${meta.service}`}`}
              onClick={onClick(i)}
              aria-label={`${num}. ${step.title} — ${step.text} (${serviceNames[meta.service]})`}
              className="relative block rounded-full outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              {/* the glass orb */}
              <span
                className={`orb grid size-[5.25rem] place-items-center transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] sm:size-[6.5rem] ${isOpen ? "scale-50 opacity-0" : ""}`}
                style={{ ["--tint" as string]: meta.tint }}
              >
                <span className="orb-lens relative z-[1] flex flex-col items-center gap-1.5 px-2 text-center">
                  <Icon className="size-5 sm:size-[22px]" strokeWidth={1.7} aria-hidden />
                  <span className="font-display text-[0.78rem] font-semibold leading-tight tracking-[-0.01em] sm:text-[0.9rem]">{step.title}</span>
                </span>
              </span>

              {/* the full card that opens out of the orb */}
              <span
                aria-hidden={!isOpen}
                className={`glass-card absolute top-1/2 flex w-[17rem] -translate-y-1/2 flex-col overflow-hidden rounded-2xl text-start text-[#171b1b] transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] group-data-[side=start]/ball:start-0 group-data-[side=center]/ball:left-1/2 group-data-[side=center]/ball:-translate-x-1/2 group-data-[side=end]/ball:end-0 ${
                  isOpen ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
                }`}
              >
                <span className="relative block aspect-[16/9] overflow-hidden">
                  <Image src={asset(meta.image)} alt="" fill sizes="272px" className="object-cover object-top" style={{ objectPosition: meta.position }} />
                  {meta.sample && (
                    <span className="absolute end-2 bottom-2 rounded-full bg-black/45 px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.12em] text-white/85">Sample</span>
                  )}
                </span>
                <span className="flex flex-col p-5">
                <span className="flex items-center justify-between">
                  <span className="orb grid size-10 place-items-center" style={{ ["--tint" as string]: meta.tint }}>
                    <Icon className="relative z-[1] size-[18px]" strokeWidth={1.8} aria-hidden />
                  </span>
                  <span className="text-xs tabular-nums text-[#6b7470]">
                    {num} / {total}
                  </span>
                </span>
                <span className="mt-4 font-display text-lg font-semibold tracking-[-0.015em]">{step.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-[#4b5350]">{step.text}</span>
                <span className="mt-5 flex items-center gap-1 border-t border-black/5 pt-4 text-sm font-medium text-forest">
                  {serviceNames[meta.service]}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </span>
                </span>
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
