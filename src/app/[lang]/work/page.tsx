import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { projects } from "@/content/projects";
import { breadcrumbSchema, buildMetadata, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs, CtaBand, SectionHeading } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/sections/project-card";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = await getDictionary(lang);
  return buildMetadata({ locale: lang, path: "/work", ...d.meta.work });
}

export default async function WorkPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const href = (p = "") => localePath(lang, p);
  const hasConcepts = projects.length > 0;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: d.nav.home, href: href() }, { name: d.nav.work, href: href("/work") }])} />
      <section className="pt-[calc(var(--header-h)+4rem)] pb-16">
        <div className="container-x">
          <Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.work }]} />
          <SectionHeading as="h1" eyebrow={d.work.eyebrow} title={d.work.title} intro={d.work.intro} />
          {hasConcepts && (
            <p className="mt-10 flex max-w-3xl gap-3 border border-line/15 p-5 text-sm text-paper/75">
              <Info className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden /> {d.work.disclaimer}
            </p>
          )}
        </div>
      </section>
      <section className="pb-32">
        <div className="container-x grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} lang={lang} d={d} offset={i % 2 === 1} />)}
        </div>
      </section>
      <CtaBand title={d.home.contactTitle} text={d.home.contactText} href={href("/contact")} cta={d.nav.startProject} />
    </>
  );
}
