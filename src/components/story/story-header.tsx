import Image from "next/image";
import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import type { StoryMedia } from "@/content/stories/media";
import { Accent } from "@/components/ui/primitives";
import type { Story } from "@/content/stories/types";

/** Breadcrumbs stay translated; the article copy below them is English. */
export function StoryHeader({ header, breadcrumbs, meta, hero }: { header: Story["header"]; breadcrumbs: ReactNode; meta: ReactNode; hero?: StoryMedia["hero"] }) {
  return (
    <header className="relative isolate overflow-hidden pt-[calc(var(--header-h)+3rem)] pb-12">
      {hero && (
        // decorative: a faint poster behind the headline, fading into the page
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <Image src={asset(hero.src)} alt="" fill sizes="100vw" loading="eager" className="story-hero-img object-cover" style={{ objectPosition: hero.position }} />
          <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/25 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-transparent" />
        </div>
      )}
      <div className="container-x">
        {breadcrumbs}
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-16" lang="en" dir="ltr">
          <div className="md:col-span-8">
            <p className="tag-bracket">{header.tag}</p>
            <h1 className="mt-5 font-display text-[length:var(--text-display)] font-semibold leading-[0.98] tracking-[-0.035em] text-balance">
              <Accent text={header.title} />
            </h1>
          </div>
          <div className="md:col-span-4">
            <p className="max-w-xl text-xl leading-relaxed text-paper/75">{header.intro}</p>
            {meta}
          </div>
        </div>
      </div>
    </header>
  );
}
