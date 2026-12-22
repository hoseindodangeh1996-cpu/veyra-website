import Link from "next/link";
import { ArrowUpRight, Camera, Cog, Code2, ImageIcon, PenTool, Search, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Mark } from "@/components/ui/logo";

/* ---------- Media placeholder: clearly labelled slot for future photography ---------- */
export function MediaPlaceholder({
  label,
  note,
  ratio = "4/5",
  tone,
  className = "",
  reveal = true,
}: {
  label: string;
  note?: string;
  ratio?: string;
  tone?: string;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <figure
      {...(reveal ? { "data-reveal": "clip" } : {})}
      className={`media-placeholder group ${className}`}
      style={{ aspectRatio: ratio, ["--ph-tone" as string]: tone }}
      role="img"
      aria-label={`${label}${note ? ` — ${note}` : ""}`}
    >
      <div className="absolute inset-0 flex flex-col items-start justify-end p-5">
        <span className="flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] text-paper/55">
          <ImageIcon className="size-3.5" aria-hidden /> {label}
        </span>
        {note && <span className="mt-1 text-sm text-paper/80">{note}</span>}
      </div>
      <span aria-hidden className="absolute end-4 top-4 size-2 rounded-full bg-signal/80" />
    </figure>
  );
}

/* ---------- Buttons ---------- */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
}) {
  const styles = {
    primary: "bg-paper text-ink hover:bg-signal",
    light: "bg-paper text-ink hover:bg-signal",
    ghost: "border border-line/20 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
    </Link>
  );
}

/* ---------- Editorial accent: last word of a headline in serif italic ---------- */
export function Accent({ text }: { text: string }) {
  const trimmed = text.trim();
  const i = trimmed.lastIndexOf(" ");
  if (i < 0) return <span className="accent">{trimmed}</span>;
  return (
    <>
      {trimmed.slice(0, i)} <span className="accent">{trimmed.slice(i + 1)}</span>
    </>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: As = "h2",
  size = "md",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  as?: "h1" | "h2";
  /** xl = editorial display size for the main sections */
  size?: "md" | "xl";
  className?: string;
}) {
  return (
    <div className={`max-w-4xl ${className}`}>
      {eyebrow && <p data-reveal className="eyebrow mb-6">{eyebrow}</p>}
      <As data-reveal className={`font-display font-semibold tracking-[-0.035em] text-balance ${size === "xl" ? "text-[length:var(--text-display)] leading-[0.95]" : "text-[length:var(--text-title)] leading-[1.02]"}`}>
        <Accent text={title} />
      </As>
      {intro && <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/65">{intro}</p>}
    </div>
  );
}

/* ---------- Breadcrumbs ---------- */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-10">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-stone">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {item.href ? <Link href={item.href} className="hover:text-paper">{item.name}</Link> : <span aria-current="page" className="text-paper/80">{item.name}</span>}
            {i < items.length - 1 && <ChevronRight className="size-3 rtl:-scale-x-100" aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- Service icon ---------- */
const icons = { pen: PenTool, camera: Camera, code: Code2, search: Search, cog: Cog };
export function ServiceIcon({ name, className = "size-5" }: { name: keyof typeof icons; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden strokeWidth={1.5} />;
}

/* ---------- CTA band ---------- */
export function CtaBand({ eyebrow, title, text, href, cta }: { eyebrow?: string; title: string; text: string; href: string; cta: string }) {
  return (
    <section data-nav="contact" className="relative overflow-hidden bg-forest text-ivory">
      <Mark className="pointer-events-none absolute -end-24 -bottom-24 size-[28rem] opacity-[0.07] md:size-[36rem]" />
      <div className="container-x relative grid gap-10 py-24 md:grid-cols-12 md:items-end md:py-32">
        <div className="md:col-span-8">
          {eyebrow && <p className="mb-6 text-xs font-medium uppercase tracking-[0.18em] text-gold">{eyebrow}</p>}
          <h2 data-reveal className="font-display text-[length:var(--text-display)] font-medium leading-[0.98] tracking-[-0.035em] text-balance [&_.accent]:text-gold"><Accent text={title} /></h2>
        </div>
        <div className="md:col-span-4">
          <p data-reveal className="mb-8 text-lg text-ivory/75">{text}</p>
          <Link href={href} className="group inline-flex items-center gap-3 bg-gold px-6 py-4 text-sm font-medium text-charcoal transition-colors hover:bg-ivory">
            {cta}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
