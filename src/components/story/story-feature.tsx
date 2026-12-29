import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrowserShot } from "@/components/sections/project-card";
import { storyTitle } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Shot, Story } from "@/content/stories/types";

/** One wide row that features a case story on the blog index. */
export function StoryFeature({ header, image, href, readLabel, note }: {
  header: Story["header"];
  /** with `position` the image is a photograph in a plain frame; without it, a screenshot in a browser frame */
  image: Shot & { position?: string };
  href: string;
  readLabel: string;
  note?: string;
}) {
  return (
    <article data-reveal className="border-y border-line/15 py-10 [article+&]:border-t-0">
      <Link href={href} className="group grid gap-8 md:grid-cols-12 md:items-center md:gap-16">
        <div className="md:col-span-7">
          {image.position ? (
            <div className="relative aspect-[16/9] overflow-hidden border border-line/15 bg-ink-2">
              <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]" style={{ objectPosition: image.position }} />
            </div>
          ) : (
            <BrowserShot src={image.src} alt={image.alt} sizes="(min-width: 768px) 58vw, 100vw" position="bottom" flat />
          )}
        </div>
        <div className="md:col-span-5" lang="en" dir="ltr">
          <p className="tag-bracket">{header.tag}</p>
          <h2 className={`mt-4 ${storyTitle}`}>
            <Accent text={header.title} />
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/75">{header.intro}</p>
          {note && <p className="caption-mono mt-4 uppercase text-stone">{note}</p>}
          <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium">
            <span className="link-line pb-0.5 group-hover:[background-size:100%_1px]">{readLabel}</span>
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}
