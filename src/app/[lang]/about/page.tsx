import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand, MediaPlaceholder, Accent } from "@/components/ui/primitives";
import { Photo } from "@/components/ui/photo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "/about", ...d.meta.about });
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  const a = d.about;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.about, href: href("/about") }])} />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-20">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.about }]} />
          <p className="eyebrow mb-6">{a.eyebrow}</p>
          <h1 className="page-in font-display text-mega font-semibold leading-[0.92] tracking-[-0.045em]"><Accent text={a.title} /></h1>
          <p className="mt-12 max-w-3xl text-xl leading-relaxed text-paper/75 md:text-2xl">{a.lead}</p>
        </div>
      </section>

      <div className="container-x">
        <Photo id="studioWide" lang={lang} sampleLabel={d.common.samplePhoto} sizes="100vw" className="aspect-[21/9] rounded-2xl" />
      </div>

      <section className="py-28 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <h2 data-reveal className="font-display text-[length:var(--text-title)] font-medium leading-[1.05] tracking-[-0.03em] md:col-span-5">{a.storyTitle}</h2>
          <div className="space-y-6 text-lg leading-relaxed text-paper/70 md:col-span-6 md:col-start-7">
            {a.story.map((p, i) => <p key={i} data-reveal>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="bg-paper py-28 text-ink md:py-36">
        <div className="container-x">
          <h2 data-reveal className="font-display text-[length:var(--text-title)] font-medium tracking-[-0.03em]">{a.valuesTitle}</h2>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <div key={v.title} data-reveal style={{ ["--i" as string]: i }} className="border-t-2 border-ink pt-6">
                <h3 className="font-display text-2xl font-medium">{v.title}</h3>
                <p className="mt-3 text-ink/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 data-reveal className="font-display text-[length:var(--text-title)] font-medium leading-[1.05] tracking-[-0.03em]">{a.marketsTitle}</h2>
            <p data-reveal className="mt-6 text-lg text-paper/70">{a.marketsText}</p>
          </div>
          <MediaPlaceholder ratio="4/3" tone="#22201d" label={d.common.imagePlaceholder} note="Yerevan — city / studio exterior" />
        </div>
      </section>

      <section className="border-t border-line/10 py-24">
        <div className="container-x">
          <h2 className="font-display text-3xl font-medium">{a.teamTitle}</h2>
          <p className="mt-3 text-paper/60">{a.teamText}</p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[0, 1, 2, 3].map((i) => (
              <MediaPlaceholder key={i} ratio="3/4" label={d.common.imagePlaceholder} note={`Team member ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={d.home.contactTitle} text={d.home.contactText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
