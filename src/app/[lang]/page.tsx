import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { isLocale, t, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { serviceConfig, serviceSlugs, type ServiceSlug } from "@/content/services";
import { projects } from "@/content/projects";
import { photos, type PhotoKey } from "@/content/media";
import { buildMetadata, organizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { asset } from "@/lib/asset";
import { Photo } from "@/components/ui/photo";
import { Wordmark } from "@/components/ui/logo";
import { ButtonLink, CtaBand, SectionHeading, ServiceIcon } from "@/components/ui/primitives";
import { HeroTeaser } from "@/components/motion/hero-teaser";
import { ProcessTimeline } from "@/components/motion/process-timeline";
import { BrowserShot, ProjectCard } from "@/components/sections/project-card";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "", ...d.meta.home });
}

/** Visual for each service card: a studio photo or a real project screenshot. */
const serviceVisual: Record<ServiceSlug, { photo: PhotoKey } | { shot: string }> = {
  "branding-design": { photo: "logoSketch" },
  "content-production": { photo: "studioSetup" },
  "web-software-development": { shot: asset("/work/shots/hostel.webp") },
  "seo-digital-marketing": { shot: asset("/work/shots/seyedcolor.webp") },
  "business-automation": { shot: asset("/work/shots/newtab.webp") },
};

const teaserPhotos: PhotoKey[] = ["tripodSoftboxes", "studioWide", "mic", "editing", "logoSketch"];

export default async function HomePage({ params }: Props) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const d = await getDictionary(lang);
  const href = (p = "") => `/${lang}${p}`;
  const serviceNames = serviceSlugs.map((s) => d.services[s].name);
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  const slides = teaserPhotos.map((key, i) => ({
    src: photos[key].src,
    alt: t(photos[key].alt, lang),
    tag: d.teaser.slides[i].tag,
    line: d.teaser.slides[i].line,
  }));

  const gearTiles: { id: PhotoKey; item: keyof typeof d.gear.items; className: string }[] = [
    { id: "tripodSoftboxes", item: "tripod", className: "col-span-2 row-span-2" },
    { id: "cameraTripod", item: "camera", className: "col-span-1 row-span-1" },
    { id: "studioWide", item: "light", className: "col-span-1 row-span-1" },
    { id: "mic", item: "mic", className: "col-span-1 row-span-1" },
    { id: "logoSketch", item: "design", className: "col-span-1 row-span-1" },
    { id: "editing", item: "editing", className: "col-span-2 row-span-1" },
  ];

  return (
    <>
      <JsonLd data={organizationSchema(lang, d.meta.home.description)} />

      {/* 1 — HERO: big wordmark, full-width studio frame, statement on the end side */}
      <section className="relative pt-[calc(var(--header-h)+1.25rem)]">
        <div className="container-x">
          <div className="page-in text-paper">
            <Wordmark className="h-auto w-full" title="PIXORA" />
          </div>
        </div>

        <div className="container-x mt-6 md:mt-10">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink-3 sm:aspect-[16/10] lg:aspect-[21/9]">
            <HeroTeaser framed slides={slides} labels={{ label: d.teaser.label, pause: d.teaser.pause, play: d.teaser.play }} sampleLabel={d.common.samplePhoto} />
          </div>
        </div>

        <div className="container-x grid gap-12 pt-14 pb-16 md:grid-cols-12 md:pt-20 md:pb-24">
          <div className="flex flex-col justify-end gap-8 md:col-span-5">
            <p className="tag-bracket page-in">{d.hero.eyebrow}</p>
            <p className="page-in max-w-md text-lg leading-relaxed text-paper/75 [animation-delay:.4s]">{d.hero.sub}</p>
            <div className="page-in flex flex-wrap gap-3 [animation-delay:.6s]">
              <ButtonLink href={href("/services")}>{d.hero.ctaPrimary}</ButtonLink>
              <ButtonLink href={href("/contact")} variant="ghost">{d.hero.ctaSecondary}</ButtonLink>
            </div>
          </div>
          <h1 className="font-display text-[length:clamp(3.2rem,9vw,9.5rem)] font-semibold leading-[0.9] tracking-[-0.045em] md:col-span-7 md:text-end">
            {d.hero.title.map((w, i) => {
              const last = i === d.hero.title.length - 1;
              return (
                <span key={i}>
                  {last && <br />}
                  <span className={`hero-word ${last ? "" : "me-[0.2em]"}`} style={{ ["--i" as string]: i }}>
                    <span className={last ? "accent pe-[0.08em]" : undefined}>{w}</span>
                  </span>
                </span>
              );
            })}
          </h1>
        </div>

        <div className="container-x flex items-end justify-between gap-6 border-t border-line/15 py-5 text-xs uppercase tracking-[0.14em] text-paper/60">
          <span>{d.hero.location}</span>
          <a href="#studio" className="flex items-center gap-2 hover:text-paper">
            {d.hero.scroll} <ArrowDown className="size-3.5" aria-hidden />
          </a>
        </div>
      </section>

      {/* Marquee */}
      <div aria-hidden className="overflow-hidden border-y border-line/10 bg-ink-2 py-5" dir="ltr">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-2xl font-medium tracking-[-0.02em] text-paper/80 md:text-3xl">
          {[...serviceNames, ...serviceNames, ...serviceNames, ...serviceNames].map((n, i) => (
            <span key={i} className="flex items-center gap-12">
              {n} <span className="text-signal">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2 — INSIDE THE STUDIO (gear mosaic) */}
      <section id="studio" data-nav="studio" className="scroll-mt-20 py-28 md:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading eyebrow={d.gear.eyebrow} title={d.gear.title} intro={d.gear.intro} />
            <ButtonLink href={href("/studio")} variant="ghost">{d.home.studioCta}</ButtonLink>
          </div>
          <div className="mt-16 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4">
            {gearTiles.map((tile, i) => {
              const item = d.gear.items[tile.item];
              return (
                <figure key={tile.id} data-reveal style={{ ["--i" as string]: i }} className={`group relative overflow-hidden ${tile.className}`}>
                  <Photo
                    id={tile.id}
                    lang={lang}
                    sampleLabel={d.common.samplePhoto}
                    showTag={false}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0"
                    imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 [text-shadow:0_1px_14px_color-mix(in_oklab,var(--color-ink)_80%,transparent)] md:p-6">
                    <span className="flex items-baseline gap-2.5">
                      <span className="font-display text-sm font-semibold tabular-nums text-signal">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-base font-semibold tracking-[-0.01em] text-paper md:text-xl">{item.title}</span>
                    </span>
                    <span className="mt-1.5 hidden max-w-sm text-sm leading-snug text-paper/90 md:block">{item.text}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <p className="caption-mono mt-4 text-paper/40">{d.gear.note}</p>
        </div>
      </section>

      {/* 3 — SERVICES (image cards) */}
      <section data-nav="services" className="border-t border-line/10 py-28 md:py-36">
        <div className="container-x">
          <SectionHeading size="xl" eyebrow={d.home.servicesEyebrow} title={d.home.servicesTitle} intro={d.home.servicesIntro} />
          <div className="mt-16 grid gap-x-4 gap-y-10 md:grid-cols-6">
            {serviceSlugs.map((slug, i) => {
              const s = d.services[slug];
              const c = serviceConfig[slug];
              const v = serviceVisual[slug];
              return (
                <Link
                  key={slug}
                  href={href(`/services/${slug}`)}
                  data-reveal
                  style={{ ["--i" as string]: i }}
                  className={`group block ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}
                >
                  <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/11]" : "aspect-[4/3]"}`}>
                    {"photo" in v ? (
                      <Photo id={v.photo} lang={lang} sampleLabel={d.common.samplePhoto} className="absolute inset-0" imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                    ) : (
                      <Image src={v.shot} alt={s.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                    )}
                    <div aria-hidden className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/0" />
                    <span className="absolute start-4 top-4 flex items-center gap-2 bg-ink px-3 py-1.5 text-xs text-paper">
                      <ServiceIcon name={c.icon} className="size-3.5 text-signal" /> <span className="tag-bracket !text-paper">{c.index}</span>
                    </span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <p className="max-w-xs text-sm text-paper/55">{s.short}</p>
                    <h3 className="flex items-center gap-2 text-end font-display text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-signal md:text-3xl">
                      {s.name}
                      <ArrowUpRight className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" aria-hidden />
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 — BRAND BUILDING PROCESS */}
      <section data-nav="services" className="border-t border-line/10 bg-ink-2">
        <ProcessTimeline steps={d.home.steps} eyebrow={d.home.processEyebrow} title={d.home.processTitle} intro={d.home.processIntro} />
      </section>

      {/* 5 — WEB & TECHNOLOGY (real screenshots) */}
      <section data-nav="services" className="overflow-hidden py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={d.home.techEyebrow} title={d.home.techTitle} intro={d.home.techText} />
            <ul className="mt-10 grid gap-px bg-line/10 sm:grid-cols-2">
              {d.home.techItems.map((item, i) => (
                <li key={item.title} data-reveal style={{ ["--i" as string]: i }} className="bg-ink p-5">
                  <ServiceIcon name={(["code", "code", "search", "cog"] as const)[i]} className="mb-4 size-5 text-signal" />
                  <h3 className="font-display text-base font-medium">{item.title}</h3>
                  <p className="mt-1 text-sm text-paper/60">{item.text}</p>
                </li>
              ))}
            </ul>
            <ButtonLink href={href("/services/web-software-development")} variant="ghost" className="mt-10">{d.home.techCta}</ButtonLink>
          </div>
          <div className="relative lg:col-span-7" dir="ltr">
            <div data-reveal className="w-[88%]">
              <BrowserShot src={asset("/work/shots/newtab.webp")} alt="Yerevan New Tab" tone="#1d2433" label="" />
            </div>
            <div data-reveal style={{ ["--i" as string]: 2 }} className="relative -mt-[22%] ms-auto w-[62%]">
              <BrowserShot src={asset("/work/shots/dongi.webp")} alt="Բաժանիր" tone="#1e2430" label="" />
            </div>
            <div data-reveal style={{ ["--i" as string]: 4 }} className="absolute -bottom-6 start-[6%] w-[38%]">
              <BrowserShot src={asset("/work/shots/pdf-toolkit.webp")} alt="AI PDF Toolkit" tone="#1a1f26" label="" />
            </div>
          </div>
        </div>
      </section>

      {/* 6 — SELECTED PROJECTS */}
      <section data-nav="work" className="border-t border-line/10 py-28 md:py-36">
        <div className="container-x">
          <SectionHeading size="xl" eyebrow={d.home.workEyebrow} title={d.home.workTitle} intro={d.home.workText} className="md:ms-auto md:text-end md:[&_p.max-w-2xl]:ms-auto" />
          {/* staggered editorial layout: varied widths and vertical offsets */}
          <div className="mt-20 grid gap-y-16 md:grid-cols-12 md:gap-x-8">
            {featured.map((p, i) => (
              <div key={p.slug} className={["md:col-span-7", "md:col-span-4 md:col-start-9 md:mt-48", "md:col-span-5 md:col-start-2 md:-mt-10", "md:col-span-6 md:col-start-7 md:mt-24"][i % 4]}>
                <ProjectCard project={p} lang={lang} d={d} />
              </div>
            ))}
          </div>
          <div className="mt-20 flex md:justify-end">
            <ButtonLink href={href("/work")} variant="ghost">{d.common.viewAll}</ButtonLink>
          </div>
        </div>
      </section>

      {/* 7 — WHY PIXORA */}
      <section data-nav="about" className="bg-ink-2 py-28 md:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={d.home.whyEyebrow} title={d.home.whyTitle} />
          <div className="mt-16 grid gap-px bg-line/10 md:grid-cols-2 lg:grid-cols-4">
            {d.home.why.map((w, i) => (
              <div key={w.title} data-reveal style={{ ["--i" as string]: i }} className="group bg-ink-2 p-8 transition-colors duration-500 hover:bg-ink-3">
                <span className="font-display text-5xl font-bold text-line/10 transition-colors duration-500 group-hover:text-signal">0{i + 1}</span>
                <h3 className="mt-10 font-display text-xl font-medium">{w.title}</h3>
                <p className="mt-3 text-paper/60">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 — OUR APPROACH */}
      <section data-nav="about" className="py-28 md:py-36">
        <div className="container-x">
          <p data-reveal className="eyebrow mb-6">{d.home.approachEyebrow}</p>
          <h2 data-reveal className="max-w-5xl font-display text-[length:var(--text-display)] font-medium leading-[0.98] tracking-[-0.04em]">{d.home.approachTitle}</h2>
          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {d.home.approach.map((a, i) => (
              <div key={a.title} data-reveal style={{ ["--i" as string]: i }} className="border-t border-signal pt-6">
                <h3 className="font-display text-xl font-medium">{a.title}</h3>
                <p className="mt-3 text-paper/60">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 — CONTACT */}
      <CtaBand eyebrow={d.home.contactEyebrow} title={d.home.contactTitle} text={d.home.contactText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
