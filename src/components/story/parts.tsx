import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Shot } from "@/content/stories/types";

export const storySection = "py-20 md:py-32";
export const storyTitle = "font-display font-semibold text-[length:var(--text-title)] leading-[1.04] tracking-[-0.03em] text-balance";
export const storyText = "max-w-xl text-lg leading-relaxed text-paper/75";

export function Caption({ children, className = "" }: { children: string; className?: string }) {
  return <figcaption className={`caption-mono mt-3 text-stone ${className}`}>{children}</figcaption>;
}

export function StoryLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center gap-2 font-medium text-paper">
      <span className="link-line pb-0.5">{children}</span>
      <ArrowUpRight className="size-4 shrink-0 rtl:-scale-x-100" aria-hidden />
    </Link>
  );
}

/** Screenshot presented inside a plain phone frame. */
export function PhoneShot({ src, alt, ratio = "390/844", sizes = "(min-width: 768px) 25vw, 70vw" }: Shot & { ratio?: string; sizes?: string }) {
  return (
    <div className="rounded-[1.25rem] border border-line/15 bg-charcoal p-1.5">
      <div className="relative overflow-hidden rounded-[0.9rem]" style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
