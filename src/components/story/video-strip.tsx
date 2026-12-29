"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import type { MediaVideo } from "@/content/stories/media";

/**
 * One muted clip. With motion allowed it plays while in view; otherwise it stays on
 * its poster until the button is pressed. A visitor's pause is respected.
 */
function Clip({ video }: { video: MediaVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion-ok")) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!stopped.current) el.play().catch(() => {});
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current!;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  const Icon = playing ? Pause : Play;

  return (
    <div className="relative overflow-hidden rounded-lg border border-line/15 bg-ink-2" style={{ aspectRatio: `${video.w} / ${video.h}` }}>
      <video
        ref={ref}
        src={asset(video.src)}
        poster={asset(video.poster)}
        muted
        playsInline
        loop
        preload="none"
        aria-label={video.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} video: ${video.alt}`}
        className="absolute end-2 bottom-2 grid size-11 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
      >
        <Icon className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/** Vertical clips side by side at one height; two up and one wide on phones. */
export function VideoStrip({ items }: { items: MediaVideo[] }) {
  return (
    <ul className="mx-auto grid max-w-4xl grid-cols-2 gap-3 md:flex md:items-start md:gap-5">
      {items.map((video, i) => (
        <li key={video.src} className={`min-w-0 md:basis-0 ${i === 2 ? "col-span-2" : ""}`} style={{ flexGrow: video.w / video.h }}>
          <Clip video={video} />
        </li>
      ))}
    </ul>
  );
}
