import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { asset } from "@/lib/asset";
import { formatDate } from "@/lib/blog";
import { blogPostingSchema, breadcrumbSchema, localePath } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Accent, Breadcrumbs } from "@/components/ui/primitives";
import { StoryHeader } from "@/components/story/story-header";
import type { StoryMedia } from "@/content/stories/media";

/** Base placement of a chart inside the article grid; pages add their own column span. */
export const chartAt = "mt-12 min-w-0 md:mt-16 lg:col-span-12";

type Article<K extends string> = {
  path: string;
  seo: { description: string };
  meta: { author: string; date: string; minutes: number };
  header: { tag: string; title: string; intro: string };
  sections: { h2: string; p: string[]; chart?: K; after?: string[] }[];
  measure: { h2: string; groups: { stage: string; items: string[] }[] };
  photos: { after: string; alt: string; file?: string }[];
};

const grid = "container-x grid gap-x-8 lg:grid-cols-12";
const textColumn = "lg:col-span-8 lg:col-start-3";
const h2 = "font-display text-[length:var(--text-title)] font-semibold leading-[1.04] tracking-[-0.03em] text-balance";
const prose = "max-w-2xl text-lg leading-relaxed text-paper/75";

/** Editorial stage article: header, text sections with charts between them, closing checklist. */
export function StoryArticle<K extends string>({
  story,
  lang,
  d,
  stage,
  charts,
  tinted,
  hero,
  inserts = {},
}: {
  story: Article<K>;
  lang: Locale;
  d: Dictionary;
  /** the stage name in the visitor's language, as on the brand-building orbit */
  stage: string;
  charts: Record<K, ReactNode>;
  /** the one section set on the darker surface, for rhythm */
  tinted: K;
  /** faint image behind the header */
  hero?: StoryMedia["hero"];
  /** real-work bands, keyed by the index of the section they follow */
  inserts?: Record<number, ReactNode>;
}) {
  const href = (p = "") => localePath(lang, p);

  return (
    <>
      <JsonLd
        data={[
          blogPostingSchema({ locale: lang, path: story.path, title: story.header.title, description: story.seo.description, date: story.meta.date, author: story.meta.author }),
          breadcrumbSchema([
            { name: d.nav.home, href: href() },
            { name: d.nav.blog, href: href("/blog") },
            { name: stage, href: href(story.path) },
          ]),
        ]}
      />

      <article>
        <StoryHeader
          hero={hero}
          header={story.header}
          breadcrumbs={<Breadcrumbs items={[{ name: d.nav.home, href: href() }, { name: d.nav.blog, href: href("/blog") }, { name: stage }]} />}
          meta={
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line/15 py-4 text-xs uppercase tracking-[0.12em] text-stone">
              <span>{d.blog.by} {story.meta.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={story.meta.date}>{formatDate(story.meta.date, lang)}</time>
              <span aria-hidden>·</span>
              <span>{story.meta.minutes} {d.blog.minRead}</span>
            </p>
          }
        />
        <div lang="en" dir="ltr">
          {story.sections.map((s, i) => {
            const photo = story.photos.find((p) => p.after === s.h2);
            return (
              <Fragment key={s.h2}>
                <section className={`border-t border-line/10 py-16 md:py-24 ${s.chart === tinted ? "bg-ink-2" : ""}`}>
                  <div className={grid}>
                    <div className={textColumn}>
                      <h2 className={`max-w-3xl ${h2}`}>
                        <Accent text={s.h2} />
                      </h2>
                      {s.p.map((p) => (
                        <p key={p} className={`mt-6 ${prose}`}>{p}</p>
                      ))}
                    </div>
                    {s.chart && charts[s.chart]}
                    {s.after && (
                      <div className={`mt-6 md:mt-10 ${textColumn}`}>
                        {s.after.map((p) => (
                          <p key={p} className={`mt-6 ${prose}`}>{p}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
                {photo?.file && (
                  <div className="container-x pb-16 md:pb-24">
                    <div className="relative aspect-[16/9]" data-reveal>
                      <Image src={asset(photo.file)} alt={photo.alt} fill sizes="100vw" className="object-cover" />
                    </div>
                  </div>
                )}
                {inserts[i]}
              </Fragment>
            );
          })}

          <section className="border-t border-line/10 py-16 md:py-24">
            <div className="container-x">
              <h2 className={h2}>
                <Accent text={story.measure.h2} />
              </h2>
              <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
                {story.measure.groups.map((group) => (
                  <div key={group.stage} className="border-t border-line/15 pt-5">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.01em]">{group.stage}</h3>
                    <ul className="mt-4 space-y-3 text-paper/75">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
