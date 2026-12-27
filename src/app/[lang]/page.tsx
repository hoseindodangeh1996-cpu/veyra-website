import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { serviceConfig, serviceSlugs, type ServiceSlug } from "@/content/services";
import { buildMetadata, organizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { ButtonLink, CtaBand, SectionHeading } from "@/components/ui/primitives";
import { ProcessTimeline } from "@/components/motion/process-timeline";
import { ProcessOrbit } from "@/components/sections/process-orbit";
import { ServiceTrain } from "@/components/sections/service-train";
import { SeasonalStage } from "@/components/motion/seasonal-stage";
import { TypeRotator } from "@/components/motion/type-rotator";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "", ...d.meta.home });
}


export default async function HomePage({ params }: Props) {
  const { lang: raw } = await params;
  if (!isLocale(raw)) notFound();
  const lang: Locale = raw;
  const d = await getDictionary(lang);
  const href = (p = "") => `/${lang}${p}`;

  return (
    <>
      <JsonLd data={organizationSchema(lang, d.meta.home.description)} />

      {/* 1 — HERO: brand-building stages orbiting as coloured balls, statement below */}
      <section className="relative pt-[calc(var(--header-h)+1.5rem)] md:pt-[calc(var(--header-h)+2rem)]">
        <div className="container-x">
          <SeasonalStage>
            <ProcessOrbit
              lang={lang}
              steps={d.home.steps}
              serviceNames={Object.fromEntries(serviceSlugs.map((s) => [s, d.services[s].name])) as Record<ServiceSlug, string>}
              label={d.home.processTitle}
            />
          </SeasonalStage>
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
            {/* real text for search engines / screen readers; the animated version is decorative */}
            <span className="sr-only">{d.hero.title.join(" ")}</span>
            <span aria-hidden>
              {d.hero.title.map((w, i) => {
                const last = i === d.hero.title.length - 1;
                const rotating = i === d.hero.rotateIndex;
                return (
                  <span key={i}>
                    {last && <br />}
                    <span className={`hero-word ${last ? "" : "me-[0.14em]"}`} style={{ ["--i" as string]: i }}>
                      {rotating ? <TypeRotator words={d.hero.rotating} className="pe-[0.08em]" /> : <span>{w}</span>}
                    </span>
                  </span>
                );
              })}
            </span>
          </h1>
        </div>

        <div className="container-x flex items-end justify-between gap-6 border-t border-line/15 py-5 text-xs uppercase tracking-[0.14em] text-paper/60">
          <span>{d.hero.location}</span>
          <a href="#process" className="flex items-center gap-2 hover:text-paper">
            {d.hero.scroll} <ArrowDown className="size-3.5" aria-hidden />
          </a>
        </div>
      </section>

      {/* Services train: scroll-driven row of service "cars" */}
      <section className="overflow-hidden border-b border-line/10 py-12 md:py-16">
        <ServiceTrain
          lang={lang}
          label={d.nav.services}
          services={serviceSlugs.map((slug) => ({ slug, name: d.services[slug].name, icon: serviceConfig[slug].icon }))}
        />
      </section>

      {/* 4 — BRAND BUILDING PROCESS */}
      <section id="process" data-nav="services" className="scroll-mt-20 border-t border-line/10 bg-ink-2">
        <ProcessTimeline steps={d.home.steps} eyebrow={d.home.processEyebrow} title={d.home.processTitle} intro={d.home.processIntro} />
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
