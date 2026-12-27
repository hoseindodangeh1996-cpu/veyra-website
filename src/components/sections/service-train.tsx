"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Camera, Code2, Cog, PenTool, Search } from "lucide-react";

const icons = { pen: PenTool, camera: Camera, code: Code2, search: Search, cog: Cog };

type Service = { slug: string; name: string; icon: keyof typeof icons };

/**
 * Scroll-driven "train" of services, sized so every car fits on one screen.
 * Desktop: as the row scrolls into view the cars roll in from the right one by one
 * and couple up, rest centred while the row is in view, then roll out to the left.
 * Mobile: the cars wrap and simply fade up in sequence.
 * Everything is scrubbed to scroll; reduced motion keeps the row static.
 */
export function ServiceTrain({ lang, services, label }: { lang: string; services: Service[]; label: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const cars = gsap.utils.toArray<HTMLElement>("[data-car]", el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 92%", end: "bottom 8%", scrub: 0.9 },
      });
      // arrive: the front car first, each following car starts further back, then they couple
      tl.from(cars, { x: (i: number) => 260 + i * 70, opacity: 0, duration: 0.34, stagger: 0.03, ease: "power3.out" });
      // rest in place while the row is comfortably in view
      tl.to({}, { duration: 0.32 });
      // depart to the left
      tl.to("[data-train]", { xPercent: -18, opacity: 0.35, duration: 0.34, ease: "power1.in" });
    });

    mm.add("(max-width: 767px)", () => {
      gsap.from(gsap.utils.toArray<HTMLElement>("[data-car]:not([data-coupler])", el), {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <nav ref={root} aria-label={label} className="container-x" dir="ltr">
      <div data-train className="flex flex-wrap items-center justify-center gap-3 will-change-transform md:flex-nowrap md:gap-0">
        {services.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Fragment key={s.slug}>
              {i > 0 && <span data-car data-coupler aria-hidden className="hidden h-px w-3 shrink-0 bg-line/25 md:block xl:w-5" />}
              <Link
                data-car
                href={`/${lang}/services/${s.slug}`}
                className="group flex shrink-0 items-center gap-2 rounded-full border border-line/15 bg-ink px-3.5 py-2.5 transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink xl:gap-2.5 xl:px-5 xl:py-3"
              >
                <Icon className="size-4 text-paper/55 transition-colors group-hover:text-ink lg:size-[18px]" strokeWidth={1.5} aria-hidden />
                <span className="font-display text-[0.85rem] font-semibold tracking-[-0.02em] whitespace-nowrap lg:text-[0.95rem] xl:text-lg">{s.name}</span>
                <ArrowUpRight className="-ms-1 size-3.5 w-0 opacity-0 transition-all duration-300 group-hover:ms-0 group-hover:w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden />
              </Link>
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
