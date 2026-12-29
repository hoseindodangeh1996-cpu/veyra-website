import Image from "next/image";
import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import { Accent } from "@/components/ui/primitives";
import { BeforeAfter } from "@/components/story/before-after";
import { StoryGallery } from "@/components/story/story-gallery";
import { VideoStrip } from "@/components/story/video-strip";
import type { Logo, StoryMedia } from "@/content/stories/media";

/** A band of real work between article sections; heading and intro are optional. */
export function MediaSection({ title, intro, children }: { title?: string; intro?: string; children: ReactNode }) {
  return (
    <section className="border-t border-line/10 py-16 md:py-24">
      <div className="container-x">
        {title && (
          <div className="mb-10 md:mb-12">
            <h2 className="max-w-3xl font-display text-[length:var(--text-title)] font-semibold leading-[1.04] tracking-[-0.03em] text-balance">
              <Accent text={title} />
            </h2>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-paper/75">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** "From our work": the whole gallery, or a slice of it when it is split over two places. */
export function WorkGallery({ media, from = 0, to }: { media: StoryMedia; from?: number; to?: number }) {
  const { title, intro, items } = media.gallery;
  return (
    <MediaSection title={from === 0 ? title : undefined} intro={from === 0 ? intro : undefined}>
      <StoryGallery items={items.slice(from, to)} />
    </MediaSection>
  );
}

export function Comparison({ data }: { data: NonNullable<StoryMedia["beforeAfter"]> }) {
  return (
    <MediaSection title={data.title} intro={data.intro}>
      <BeforeAfter items={data.items} />
    </MediaSection>
  );
}

export function Videos({ data }: { data: NonNullable<StoryMedia["videos"]> }) {
  return (
    <MediaSection title={data.title} intro={data.intro}>
      <VideoStrip items={data.items} />
    </MediaSection>
  );
}

/** Logos drawn on white sit straight on the ivory tile (multiply); those drawn on black get a black tile. */
const darkTile: Record<string, string> = { Fitology: "#000000", "Gentle Life": "#0a0d0a" };

export function LogoWall({ logos, title }: { logos: Logo[]; title: string }) {
  return (
    <MediaSection title={title}>
      <ul className="grid grid-cols-3 gap-2 md:gap-4">
        {logos.map((logo) => (
          <li key={logo.src} className={`grid aspect-square place-items-center border border-line/15 p-3 md:aspect-[4/3] md:p-8 bg-ivory`} style={{ background: darkTile[logo.name] }}>
            <span className="relative block h-full w-full">
              <Image
                src={asset(logo.src)}
                alt={`${logo.name} logo`}
                fill
                sizes="(min-width: 768px) 30vw, 30vw"
                className={`object-contain transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.04] ${darkTile[logo.name] ? "" : "mix-blend-multiply"}`}
              />
            </span>
          </li>
        ))}
      </ul>
    </MediaSection>
  );
}
