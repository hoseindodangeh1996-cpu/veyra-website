import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { isServiceSlug, serviceConfig, serviceSlugs } from "@/content/services";
import { breadcrumbSchema, buildMetadata, localePath, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { Breadcrumbs, ButtonLink, CtaBand, ServiceIcon, Accent } from "@/components/ui/primitives";
import { Photo } from "@/components/ui/photo";
import type { PhotoKey } from "@/content/media";

const visual: Record<string, { photo: PhotoKey } | { shot: string }> = {
  "branding-design": { photo: "logoSketch" },
  "content-production": { photo: "tripodSoftboxes" },
  "web-software-development": { shot: asset("/work/shots/hostel.webp") },
  "seo-digital-marketing": { shot: asset("/work/shots/seo-hub.webp") },
  "business-automation": { shot: asset("/work/shots/newtab.webp") },
};

// All valid slugs are prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isServiceSlug(slug)) return {};
  const d = await getDictionary(lang);
  const s = d.services[slug];
  return buildMetadata({ locale: lang, path: `/services/${slug}`, title: s.metaTitle, description: s.metaDescription });
}

export default async function ServicePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isServiceSlug(slug)) notFound();
  const d = await getDictionary(lang);
  const s = d.services[slug];
  const c = serviceConfig[slug];
  const href = (p = "") => localePath(lang, p);
  const note = "note" in s ? (s.note as string) : null;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ locale: lang, path: `/services/${slug}`, name: s.name, description: s.metaDescription }),
          breadcrumbSchema([
            { name: d.nav.home, href: href() },
            { name: d.nav.services, href: href("/services") },
            { name: s.name, href: href(`/services/${slug}`) },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden pt-[calc(var(--header-h)+4rem)] pb-20 md:pb-28">
        <span aria-hidden className="pointer-events-none absolute -end-[5vw] top-10 font-display text-[38vw] font-bold leading-none tracking-[-0.06em] text-line/[0.025]" dir="ltr">
          {c.index}
        </span>
        <div className="container-x relative">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.services, href: href("/services") }, { name: s.name }]} />
          <p className="eyebrow mb-6 page-in">
            <ServiceIcon name={c.icon} className="size-4 text-signal" /> {s.name}
          </p>
          <h1 className="page-in max-w-5xl font-display text-[length:var(--text-display)] font-medium leading-[0.98] tracking-[-0.04em] text-balance">
            <Accent text={s.headline} />
          </h1>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <p className="page-in text-lg leading-relaxed text-paper/70 [animation-delay:.2s] md:col-span-6 md:text-xl">{s.intro}</p>
            <div className="page-in flex items-start gap-3 [animation-delay:.3s] md:col-span-5 md:col-start-8 md:justify-end">
              <ButtonLink href={href("/contact")}>{d.nav.startProject}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x">
        {"photo" in visual[slug] ? (
          <Photo id={(visual[slug] as { photo: PhotoKey }).photo} lang={lang} sampleLabel={d.common.samplePhoto} priority sizes="100vw" className="aspect-[21/9] rounded-2xl" />
        ) : (
          <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-line/10">
            <Image src={(visual[slug] as { shot: string }).shot} alt={s.name} fill priority sizes="100vw" className="object-cover object-top" />
          </div>
        )}
      </div>

      {/* Included */}
      <section className="py-28 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-reveal className="eyebrow mb-6">{c.index}</p>
            <h2 data-reveal className="font-display text-[length:var(--text-title)] font-medium leading-[1.05] tracking-[-0.03em]">{d.servicePage.includes}</h2>
          </div>
          <ul className="grid border-t border-line/10 sm:grid-cols-2 md:col-span-8">
            {s.items.map((item, i) => (
              <li key={item} data-reveal style={{ ["--i" as string]: i % 6 }} className="flex items-center gap-4 border-b border-line/10 py-5 sm:odd:pe-6">
                <span className="font-display text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-paper py-28 text-ink md:py-36">
        <div className="container-x">
          <h2 data-reveal className="max-w-3xl font-display text-[length:var(--text-title)] font-medium leading-[1.05] tracking-[-0.03em]">{d.servicePage.benefitsTitle}</h2>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {s.benefits.map((b, i) => (
              <div key={b.title} data-reveal style={{ ["--i" as string]: i }} className="border-t-2 border-ink pt-6">
                <span className="font-display text-sm text-signal">0{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-medium">{b.title}</h3>
                <p className="mt-3 text-ink/70">{b.text}</p>
              </div>
            ))}
          </div>
          {note && (
            <p data-reveal className="mt-16 flex max-w-3xl gap-3 border border-ink/20 p-6 text-ink/80">
              <Info className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
              {note}
            </p>
          )}
        </div>
      </section>

      {/* Ideal for + process */}
      <section className="py-28 md:py-36">
        <div className="container-x grid gap-16 md:grid-cols-2">
          <div>
            <h2 data-reveal className="font-display text-3xl font-medium tracking-[-0.02em]">{d.servicePage.idealFor}</h2>
            <ul className="mt-8 space-y-4">
              {s.idealFor.map((x, i) => (
                <li key={x} data-reveal style={{ ["--i" as string]: i }} className="flex items-start gap-3 text-lg text-paper/80">
                  <Check className="mt-1 size-5 shrink-0 text-signal" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 data-reveal className="font-display text-3xl font-medium tracking-[-0.02em]">{d.servicePage.processTitle}</h2>
            <ol className="mt-8 grid grid-cols-2 gap-px bg-line/10">
              {d.home.steps.map((step, i) => (
                <li key={step.title} data-reveal style={{ ["--i" as string]: i }} className="bg-ink p-5">
                  <span className="font-display text-xs text-signal">0{i + 1}</span>
                  <p className="mt-2 font-medium">{step.title}</p>
                  <p className="mt-1 text-sm text-paper/55">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line/10 py-20">
        <div className="container-x">
          <h2 className="eyebrow mb-8">{d.servicePage.related}</h2>
          <div className="grid gap-px bg-line/10 md:grid-cols-2">
            {c.related.map((r) => (
              <Link key={r} href={href(`/services/${r}`)} className="group flex items-center justify-between bg-ink p-8 transition-colors hover:bg-ink-2">
                <span>
                  <span className="block font-display text-2xl font-medium">{d.services[r].name}</span>
                  <span className="mt-1 block text-paper/55">{d.services[r].short}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-paper/40 transition-all group-hover:rotate-45 group-hover:text-signal rtl:-scale-x-100" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={d.servicePage.ctaTitle} text={d.servicePage.ctaText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
