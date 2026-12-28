import { BrowserShot } from "@/components/sections/project-card";
import { Caption, storySection, storyText, storyTitle } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Story } from "@/content/stories/types";

export function StoryChapter({ chapter }: { chapter: Story["chapter"] }) {
  return (
    <section className={storySection}>
      <div className="container-x grid gap-10 md:grid-cols-12 md:gap-16">
        <div className="md:sticky md:top-32 md:col-span-4 md:self-start">
          <h2 className={storyTitle}>
            <Accent text={chapter.title} />
          </h2>
          {chapter.paragraphs.map((p) => (
            <p key={p} className={`mt-6 ${storyText}`}>{p}</p>
          ))}
          <h3 className="mt-10 font-display text-2xl font-medium tracking-[-0.02em]">{chapter.subtitle}</h3>
          <p className={`mt-4 ${storyText}`}>{chapter.subtext}</p>
        </div>
        <figure className="md:col-span-8">
          <div data-reveal="clip">
            <BrowserShot src={chapter.image.src} alt={chapter.image.alt} sizes="(min-width: 768px) 66vw, 100vw" position="bottom" flat />
          </div>
          <Caption>{chapter.image.caption}</Caption>
        </figure>
      </div>
    </section>
  );
}
