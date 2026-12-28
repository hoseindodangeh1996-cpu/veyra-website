import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Project } from "@/content/projects";

/** Screenshot presented inside a minimal browser window. */
export function BrowserShot({ src, alt, tone, label, priority = false, sizes = "(min-width: 768px) 50vw, 100vw", ratio = "16/9", position = "top", flat = false }: { src?: string; alt: string; tone?: string; label?: string; priority?: boolean; sizes?: string; ratio?: string; position?: "top" | "bottom"; flat?: boolean }) {
  return (
    <div className={`overflow-hidden border border-line/10 bg-ink-2 ${flat ? "" : "shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]"}`}>
      <div className="flex items-center gap-1.5 border-b border-line/10 px-3 py-2" dir="ltr">
        <span className="size-2 rounded-full bg-line/20" />
        <span className="size-2 rounded-full bg-line/20" />
        <span className="size-2 rounded-full bg-signal/80" />
      </div>
      <div className="relative" style={{ aspectRatio: ratio, background: tone }}>
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${position === "bottom" ? "object-bottom" : "object-top"}`} />
        ) : (
          <div className="media-placeholder absolute inset-0 grid place-items-center" style={{ ["--ph-tone" as string]: tone }}>
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-paper/55">
              <ImageIcon className="size-4" aria-hidden /> {label}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function KindBadge({ kind, d }: { kind: Project["kind"]; d: Dictionary }) {
  const style = { client: "bg-signal text-ink", product: "bg-paper text-ink", concept: "border border-line/30 text-paper/80" }[kind];
  return <span className={`inline-block px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] ${style}`}>{d.work.kinds[kind]}</span>;
}

export function ProjectCard({ project, lang, d, offset = false }: { project: Project; lang: Locale; d: Dictionary; offset?: boolean }) {
  const cover = project.images[0];
  return (
    <article data-reveal className={offset ? "md:mt-24" : ""}>
      <Link href={`/${lang}/work/${project.slug}`} className="group block">
        <div className="relative transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5">
          <BrowserShot src={cover?.src} alt={cover ? t(cover.alt, lang) : ""} tone={project.tone} label={d.common.screenshotSoon} />
          <span className="absolute start-4 top-12"><KindBadge kind={project.kind} d={d} /></span>
          <span className="absolute bottom-4 end-4 grid size-12 translate-y-3 place-items-center bg-signal text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-5 rtl:-scale-x-100" aria-hidden />
          </span>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="caption-mono uppercase text-stone">{t(project.industry, lang)}</p>
            <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-signal">{t(project.title, lang)}</h3>
            <p className="mt-2 max-w-md text-paper/60">{t(project.summary, lang)}</p>
          </div>
          <span className="shrink-0 font-display text-sm text-paper/40">{project.year}</span>
        </div>
      </Link>
    </article>
  );
}
