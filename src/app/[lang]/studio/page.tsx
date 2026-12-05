import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cpu, Sparkles } from "lucide-react";
import { isLocale, t, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { equipment, equipmentCategories, type EquipmentItem } from "@/content/equipment";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand, SectionHeading } from "@/components/ui/primitives";
import { Photo } from "@/components/ui/photo";
import { asset } from "@/lib/asset";
import { photos, type PhotoKey } from "@/content/media";

const categoryPhoto: Record<string, PhotoKey> = {
  cameras: "cameraTripod",
  support: "tripodSoftboxes",
  lighting: "studioWide",
  audio: "mic",
  editing: "editing",
  ai: "designer",
};

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "/studio", ...d.meta.studio });
}

export default async function StudioPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  const physicalCats = equipmentCategories.filter((c) => c !== "ai");

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.studio, href: href("/studio") }])} />

      <section className="pt-[calc(var(--header-h)+4rem)] pb-16">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.studio }]} />
          <SectionHeading as="h1" eyebrow={d.studio.eyebrow} title={d.studio.title} intro={d.studio.intro} />
        </div>
      </section>

      <div className="container-x grid grid-cols-12 gap-4">
        <Photo id="tripodSoftboxes" lang={lang} sampleLabel={d.common.samplePhoto} priority sizes="(min-width: 768px) 66vw, 100vw" className="col-span-12 aspect-[16/9] md:col-span-8" />
        <div className="col-span-12 grid grid-cols-2 gap-4 md:col-span-4 md:grid-cols-1">
          <Photo id="mic" lang={lang} sampleLabel={d.common.samplePhoto} sizes="33vw" className="aspect-[4/3] md:aspect-auto md:h-full" />
          <Photo id="lens" lang={lang} sampleLabel={d.common.samplePhoto} sizes="33vw" className="aspect-[4/3] md:aspect-auto md:h-full" />
        </div>
      </div>

      {/* Category index */}
      <nav aria-label={d.studio.eyebrow} className="container-x mt-16">
        <ul className="flex flex-wrap gap-2">
          {equipmentCategories.map((c) => (
            <li key={c}>
              <a href={`#${c}`} className="inline-block border border-line/15 px-4 py-2 text-sm text-paper/75 transition-colors hover:border-signal hover:text-paper">
                {d.studio.categories[c]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Physical equipment */}
      <section className="py-24">
        <div className="container-x">
          <header className="mb-14 flex items-end justify-between gap-6 border-b border-line/10 pb-6">
            <div>
              <h2 className="flex items-center gap-3 font-display text-3xl font-medium md:text-4xl">
                <Cpu className="size-6 text-signal" aria-hidden /> {d.studio.physicalTitle}
              </h2>
              <p className="mt-2 text-paper/60">{d.studio.physicalText}</p>
            </div>
          </header>
          {physicalCats.map((cat) => {
            const items = equipment.filter((e) => e.category === cat);
            if (!items.length) return null;
            return (
              <div key={cat} id={cat} className="mb-16 scroll-mt-28">
                <h3 className="eyebrow mb-6">{d.studio.categories[cat]}</h3>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, i) => <EquipmentCard key={item.id} item={item} lang={lang} d={d} i={i} />)}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI tools — explicitly separate from physical gear */}
      <section id="ai" className="scroll-mt-28 border-y border-line/10 bg-ink-2 py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="flex items-center gap-3 font-display text-3xl font-medium md:text-4xl">
              <Sparkles className="size-6 text-signal" aria-hidden /> {d.studio.aiTitle}
            </h2>
            <p className="mt-3 text-paper/60">{d.studio.aiText}</p>
          </div>
          <div className="grid gap-6 md:col-span-7">
            {equipment.filter((e) => e.kind === "software").map((item, i) => <EquipmentCard key={item.id} item={item} lang={lang} d={d} i={i} horizontal />)}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-28 md:py-36">
        <div className="container-x">
          <SectionHeading eyebrow={d.studio.workflowEyebrow} title={d.studio.workflowTitle} />
          <ol className="mt-16 grid gap-px bg-line/10 sm:grid-cols-2 lg:grid-cols-6">
            {d.studio.workflow.map((w, i) => (
              <li key={w.title} data-reveal style={{ ["--i" as string]: i }} className="group relative bg-ink p-6 transition-colors hover:bg-ink-2">
                <span className="font-display text-4xl font-bold text-line/10 transition-colors group-hover:text-signal">0{i + 1}</span>
                <h3 className="mt-8 font-display text-lg font-medium">{w.title}</h3>
                <p className="mt-2 text-sm text-paper/60">{w.text}</p>
                {i < 5 && <span aria-hidden className="absolute end-3 top-6 hidden text-signal lg:block rtl:-scale-x-100">→</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line/10 py-12">
        <div className="container-x">
          <h2 className="caption-mono mb-3 uppercase text-paper/50">{d.common.photoCredits}</h2>
          <p className="mb-4 max-w-3xl text-sm text-paper/50">{d.gear.note}</p>
          <ul className="caption-mono grid gap-1 text-paper/45 md:grid-cols-2" dir="ltr">
            {Object.values(photos).filter((p) => p.credit).map((p) => (
              <li key={p.src}>
                <a href={p.credit!.url} target="_blank" rel="noopener" className="hover:text-paper">{p.alt.en}</a> — {p.credit!.author} · {p.credit!.license}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={d.servicePage.ctaTitle} text={d.servicePage.ctaText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}

function EquipmentCard({ item, lang, d, i, horizontal = false }: { item: EquipmentItem; lang: Locale; d: Dictionary; i: number; horizontal?: boolean }) {
  return (
    <article data-reveal style={{ ["--i" as string]: i }} className={`border border-line/10 bg-ink ${horizontal ? "grid sm:grid-cols-[14rem_1fr]" : ""}`}>
      {item.image ? (
        <Image src={asset(item.image.src)} alt={t(item.image.alt, lang)} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
      ) : (
        <Photo id={categoryPhoto[item.category]} lang={lang} sampleLabel={d.common.samplePhoto} sizes="(min-width: 1024px) 33vw, 100vw" className="aspect-[4/3]" />
      )}
      <div className="p-6">
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-stone">{d.studio.categories[item.category]}</p>
        <h4 className="mt-2 font-display text-lg font-medium">{t(item.name, lang)}</h4>
        <p className="mt-2 text-sm text-paper/65">{t(item.description, lang)}</p>
        <dl className="mt-4 text-sm">
          <dt className="text-paper/40">{d.studio.card.usage}</dt>
          <dd className="text-paper/80">{t(item.usage, lang)}</dd>
          {item.specs?.length ? (
            <>
              <dt className="mt-3 text-paper/40">{d.studio.card.specs}</dt>
              {item.specs.map((s) => <dd key={s.value} className="text-paper/80">{t(s.label, lang)}: {s.value}</dd>)}
            </>
          ) : null}
        </dl>
        {item.placeholder && <p className="mt-4 border-t border-line/10 pt-3 text-xs text-signal/80">{d.studio.card.pendingDetails}</p>}
      </div>
    </article>
  );
}
