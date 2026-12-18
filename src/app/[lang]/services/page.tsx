import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { serviceConfig, serviceSlugs } from "@/content/services";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand, SectionHeading, ServiceIcon } from "@/components/ui/primitives";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "/services", ...d.meta.services });
}

export default async function ServicesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.services, href: href("/services") }])} />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-20">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.services }]} />
          <SectionHeading as="h1" eyebrow={d.servicePage.hubEyebrow} title={d.servicePage.hubTitle} intro={d.servicePage.hubIntro} />
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid gap-px bg-line/10 md:grid-cols-2">
          {serviceSlugs.map((slug, i) => {
            const s = d.services[slug];
            const c = serviceConfig[slug];
            return (
              <article key={slug} data-reveal style={{ ["--i" as string]: i }} className={`group bg-ink ${i === 0 ? "md:col-span-2" : ""}`}>
                <Link href={href(`/services/${slug}`)} className="flex h-full flex-col p-8 transition-colors duration-500 hover:bg-ink-2 md:p-12">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-3 text-signal">
                      <ServiceIcon name={c.icon} />
                      <span className="font-display text-sm">{c.index}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-paper/40 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-signal rtl:-scale-x-100" aria-hidden />
                  </div>
                  <h2 className="mt-12 font-display text-3xl font-medium tracking-[-0.025em] md:text-4xl">{s.name}</h2>
                  <p className="mt-3 max-w-lg text-paper/60">{s.short}</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {s.items.slice(0, i === 0 ? 10 : 6).map((item) => (
                      <li key={item} className="border border-line/10 px-3 py-1.5 text-xs text-paper/70">{item}</li>
                    ))}
                  </ul>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand title={d.servicePage.ctaTitle} text={d.servicePage.ctaText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
