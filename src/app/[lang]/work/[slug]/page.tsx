import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { isLocale, locales, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getProject, projects } from "@/content/projects";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand, Accent } from "@/components/ui/primitives";
import { BrowserShot, KindBadge, ProjectCard } from "@/components/sections/project-card";

// All valid slugs are prerendered via generateStaticParams; unknown slugs 404.
export const instant = false;

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(lang) || !p) return {};
  const d = await getDictionary(lang);
  const prefix = p.kind === "concept" ? `${d.common.concept}: ` : "";
  return buildMetadata({ locale: lang, path: `/work/${slug}`, title: `${prefix}${t(p.title, lang)} | PIXORA`, description: t(p.summary, lang) });
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!isLocale(lang) || !p) notFound();
  const d = await getDictionary(lang);
  const href = (x = "") => localePath(lang, x);
  const title = t(p.title, lang);
  const [cover, ...rest] = p.images;
  const more = projects.filter((x) => x.slug !== p.slug && x.services.some((s) => p.services.includes(s))).slice(0, 2);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.work, href: href("/work") }, { name: title, href: href(`/work/${slug}`) }])} />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-16">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.work, href: href("/work") }, { name: title }]} />
          <div className="mb-6"><KindBadge kind={p.kind} d={d} /></div>
          <h1 className="page-in max-w-5xl font-display text-[length:var(--text-display)] font-medium leading-[0.98] tracking-[-0.04em]"><Accent text={title} /></h1>
          <p className="mt-8 max-w-2xl text-xl text-paper/70">{t(p.summary, lang)}</p>
          <dl className="mt-12 grid gap-8 border-t border-line/10 pt-8 sm:grid-cols-4">
            <div>
              <dt className="eyebrow mb-2">{d.work.labels.industry}</dt>
              <dd>{t(p.industry, lang)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow mb-2">{d.work.labels.services}</dt>
              <dd className="flex flex-wrap gap-2">
                {p.services.map((s) => (
                  <Link key={s} href={href(`/services/${s}`)} className="border border-line/15 px-3 py-1 text-sm hover:border-signal">{d.services[s].name}</Link>
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">{d.work.labels.stack}</dt>
              <dd className="caption-mono flex flex-wrap gap-x-3 gap-y-1 text-paper/75" dir="ltr">{p.stack.map((s) => <span key={s}>{s}</span>)}</dd>
            </div>
          </dl>
          {p.link && (
            <a href={p.link} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 text-sm text-signal hover:text-paper">
              {d.common.viewSource} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </a>
          )}
        </div>
      </section>

      <div className="container-x">
        <BrowserShot src={cover?.src} alt={cover ? t(cover.alt, lang) : ""} tone={p.tone} label={d.common.screenshotSoon} priority sizes="100vw" />
      </div>

      <section className="py-24">
        <div className="container-x grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-medium">{d.work.labels.objectives}</h2>
            <ul className="mt-6 space-y-3 text-lg text-paper/80">
              {p.objectives.map((o, i) => <li key={i} data-reveal className="border-b border-line/10 pb-3">{t(o, lang)}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium">{d.work.labels.process}</h2>
            <ol className="mt-6 space-y-3 text-lg text-paper/80">
              {p.process.map((o, i) => (
                <li key={i} data-reveal className="flex gap-4 border-b border-line/10 pb-3">
                  <span className="font-display text-sm text-signal">0{i + 1}</span>{t(o, lang)}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="pb-24">
          <div className="container-x">
            <h2 className="eyebrow mb-6">{d.work.labels.gallery}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {rest.map((img) => (
                <div key={img.src} className="relative aspect-square overflow-hidden bg-ink-2">
                  <Image src={img.src} alt={t(img.alt, lang)} fill sizes="50vw" className="object-contain p-6" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pb-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-medium">{d.work.labels.results}</h2>
            {p.results?.length ? (
              <ul className="mt-6 space-y-2">{p.results.map((r, i) => <li key={i}>{t(r, lang)}</li>)}</ul>
            ) : (
              <p className="mt-6 flex gap-3 border border-line/15 p-5 text-paper/70">
                <Info className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden /> {d.work.labels.resultsPending}
              </p>
            )}
          </div>
          {more.length > 0 && (
            <div className="mt-24 grid gap-8 md:grid-cols-2">
              {more.map((m) => <ProjectCard key={m.slug} project={m} lang={lang} d={d} />)}
            </div>
          )}
          <Link href={href("/work")} className="mt-16 inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-paper/60 hover:text-paper">
            <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden /> {d.common.backToWork}
          </Link>
        </div>
      </section>

      <CtaBand title={d.home.contactTitle} text={d.home.contactText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
