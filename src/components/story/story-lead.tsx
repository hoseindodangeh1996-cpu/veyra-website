"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrowserShot } from "@/components/sections/project-card";
import { Caption, PhoneShot } from "@/components/story/parts";
import type { Story } from "@/content/stories/types";

/**
 * Opening shot: desktop screen with a phone overlapping its corner.
 * Scroll-scrubbed with transforms only (no pin, no CSS transitions on the same elements).
 */
export function StoryLead({ lead }: { lead: Story["lead"] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: "[data-lead-stage]", start: "top 90%", end: "top 25%", scrub: 0.8 },
      });
      tl.fromTo("[data-lead-browser]", { scale: 0.94, y: 40 }, { scale: 1, y: 0 }, 0);
      tl.fromTo("[data-lead-phone]", { y: 80 }, { y: 0 }, 0);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="pb-20 md:pb-32">
      <figure className="container-x">
        <div data-lead-stage className="relative">
          <div data-lead-browser>
            <BrowserShot src={lead.desktop.src} alt={lead.desktop.alt} priority sizes="100vw" position="bottom" flat />
          </div>
          <div className="relative z-10 -mt-12 me-3 ms-auto w-[34%] md:absolute md:end-6 md:-bottom-12 md:m-0 md:w-[17%]">
            <div data-lead-phone>
              <PhoneShot {...lead.phone} sizes="(min-width: 768px) 17vw, 34vw" />
            </div>
          </div>
        </div>
        {/* narrow on phones: the phone shot travels past the caption while scrolling */}
        <Caption className="max-w-[58%] md:max-w-none">{lead.caption}</Caption>
      </figure>
    </section>
  );
}
