import { StoryLink, storyText, storyTitle } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Story } from "@/content/stories/types";

export function StoryClose({ close, href }: { close: Story["close"]; href: string }) {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={storyTitle}>
            <Accent text={close.title} />
          </h2>
          <p className={`mx-auto mt-6 ${storyText}`}>{close.text}</p>
          <div className="mt-6">
            <StoryLink href={href}>{close.link.label}</StoryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
