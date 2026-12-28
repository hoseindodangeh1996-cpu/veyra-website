import { BrowserShot, KindBadge } from "@/components/sections/project-card";
import { Caption, StoryLink, storySection, storyText, storyTitle } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Story } from "@/content/stories/types";

/** A client site: wide homepage shot, then the text beside a detail shot. On phones the text comes first. */
export function StoryShowcase({ showcase, href, d }: { showcase: Story["showcase"]; href: string; d: Dictionary }) {
  return (
    <section className={storySection}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4 md:row-start-2">
          <KindBadge kind="client" d={d} />
          <h2 className={`mt-5 ${storyTitle}`}>
            <Accent text={showcase.title} />
          </h2>
          {showcase.paragraphs.map((p) => (
            <p key={p} className={`mt-6 ${storyText}`}>{p}</p>
          ))}
          <div className="mt-6">
            <StoryLink href={href}>{showcase.link.label}</StoryLink>
          </div>
        </div>
        <figure className="md:col-span-12 md:row-start-1">
          <BrowserShot src={showcase.main.src} alt={showcase.main.alt} sizes="100vw" position="bottom" flat />
          <Caption>{showcase.main.caption}</Caption>
        </figure>
        <figure className="md:col-span-7 md:col-start-6 md:row-start-2">
          <BrowserShot src={showcase.detail.src} alt={showcase.detail.alt} sizes="(min-width: 768px) 58vw, 100vw" ratio="1440/826" position="bottom" flat />
          <Caption>{showcase.detail.caption}</Caption>
        </figure>
      </div>
    </section>
  );
}
