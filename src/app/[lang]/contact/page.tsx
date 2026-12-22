import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localeMeta, publishedLocales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { serviceSlugs } from "@/content/services";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, Accent } from "@/components/ui/primitives";
import { ContactForm } from "@/components/sections/contact-form";
import { ChannelGrid, LocationCard, ResponderCard, SocialLinks } from "@/components/sections/contact-details";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "/contact", ...d.meta.contact });
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const c = d.contact;
  const href = (p = "") => localePath(lang, p);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.contact, href: href("/contact") }])} />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-28">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.contact }]} />
          <p className="eyebrow mb-6">{c.eyebrow}</p>
          <h1 className="page-in font-display text-mega font-semibold leading-[0.92] tracking-[-0.045em]"><Accent text={c.title} /></h1>
          <p className="mt-10 max-w-2xl text-xl text-paper/70">{c.intro}</p>

          <div className="mt-20 grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ContactForm
                labels={c.form}
                services={serviceSlugs.map((s) => ({ value: s, label: d.services[s].name }))}
                languages={publishedLocales.map((l) => ({ value: l, label: localeMeta[l].label }))}
                defaultLanguage={lang}
              />
            </div>
            <aside className="space-y-8 lg:col-span-4">
              <ResponderCard lang={lang} d={d} />
              <ChannelGrid d={d} />
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-line/10 bg-ink-2/40 py-24">
        <div className="container-x">
          <p className="eyebrow mb-6">{c.detailsEyebrow}</p>
          <h2 className="font-display text-[length:var(--text-title)] font-medium leading-[1.05] tracking-[-0.03em]">{c.detailsTitle}</h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <LocationCard lang={lang} d={d} />
            </div>
            <div className="lg:col-span-5">
              <p className="caption-mono mb-3 uppercase text-paper/50">{c.socialTitle}</p>
              <SocialLinks d={d} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
