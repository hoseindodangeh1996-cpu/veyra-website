import Image from "next/image";
import { t, type Locale } from "@/i18n/config";
import { photos, type PhotoKey } from "@/content/media";

/** Photo from the media registry. Sample (stock) photos get a visible "sample photo" tag. */
export function Photo({
  id,
  lang,
  sampleLabel,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  imgClassName = "",
  priority = false,
  showTag = true,
}: {
  id: PhotoKey;
  lang: Locale;
  sampleLabel: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  showTag?: boolean;
}) {
  const p = photos[id];
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative "}overflow-hidden bg-ink-3 ${className}`}>
      <Image src={p.src} alt={t(p.alt, lang)} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      {p.sample && showTag && (
        <span className="absolute end-3 top-3 bg-ink/70 px-2 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-paper/80 backdrop-blur">
          {sampleLabel}
        </span>
      )}
    </div>
  );
}
