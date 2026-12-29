"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { asset } from "@/lib/asset";
import type { MediaImage } from "@/content/stories/media";

const control = "grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/60 text-white hover:bg-black";

/**
 * Masonry of real work (every image keeps its own proportions) with a click-to-enlarge
 * view. The native modal <dialog> handles focus trapping, Esc and focus return.
 */
export function StoryGallery({ items }: { items: MediaImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const shown = index === null ? null : items[index];
  // five matching pages read best as one spread
  const columns = items.length === 5 ? "md:columns-3 lg:columns-5" : "md:columns-3";

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };

  return (
    <>
      <ul className={`columns-2 gap-3 md:gap-5 ${columns}`}>
        {items.map((item, i) => (
          <li key={item.src} className="mb-3 break-inside-avoid md:mb-5">
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`Enlarge: ${item.alt}`}
                className="group block w-full cursor-zoom-in overflow-hidden border border-line/15 bg-ink-2"
              >
                <Image
                  src={asset(item.src)}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                />
              </button>
              {item.caption && <figcaption className="caption-mono mt-2 text-stone">{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Enlarged image"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        // a click on the empty area around the picture closes it
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-4 backdrop:bg-black/90 md:p-10"
      >
        {shown && (
          <div className="pointer-events-none flex h-full flex-col items-center gap-3">
            <div className="relative min-h-0 w-full flex-1">
              <Image src={asset(shown.src)} alt={shown.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <p className="text-center text-sm text-white/85" aria-live="polite">
              {shown.caption ?? shown.alt} · {index! + 1} / {items.length}
            </p>
            <div className="pointer-events-auto flex gap-3">
              <button type="button" className={control} onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft className="size-5" aria-hidden /></button>
              <button type="button" className={control} onClick={() => dialog.current?.close()} aria-label="Close"><X className="size-5" aria-hidden /></button>
              <button type="button" className={control} onClick={() => move(1)} aria-label="Next image"><ChevronRight className="size-5" aria-hidden /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
