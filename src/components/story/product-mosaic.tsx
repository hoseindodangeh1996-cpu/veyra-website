import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrowserShot } from "@/components/sections/project-card";
import { storySection, storyText, storyTitle } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Story } from "@/content/stories/types";

/** Staggered desktop placement, in item order. */
const placement = ["md:col-span-7", "md:col-span-5 md:col-start-8 md:mt-24", "md:col-span-7 md:col-start-3 md:mt-16"];

export function ProductMosaic({ mosaic, href }: { mosaic: Story["mosaic"]; href: (path: string) => string }) {
  return (
    <section className={`border-t border-line/10 ${storySection}`}>
      <div className="container-x">
        <h2 className={storyTitle}>
          <Accent text={mosaic.title} />
        </h2>
        <p className={`mt-6 ${storyText}`}>{mosaic.text}</p>

        <div className="mt-14 grid gap-12 md:grid-cols-12 md:items-start md:gap-x-16 md:gap-y-0">
          {mosaic.items.map((item, i) => (
            <article key={item.path} data-reveal className={placement[i % placement.length]}>
              <Link href={href(item.path)} className="group block">
                <div className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
                  <BrowserShot src={item.src} alt={item.alt} sizes="(min-width: 768px) 58vw, 100vw" flat />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 text-paper/75">{item.line}</p>
                <p className="caption-mono mt-3 text-stone">{item.stack}</p>
              </Link>
            </article>
          ))}
        </div>

        <Link href={href(mosaic.extra.path)} className="group mt-16 flex min-h-11 items-center justify-between gap-6 border-y border-line/15 py-5">
          <span className="text-lg">{mosaic.extra.text}</span>
          <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
