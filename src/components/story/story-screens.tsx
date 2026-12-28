import { BrowserShot } from "@/components/sections/project-card";
import { Caption, PhoneShot, storySection, storyText } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Story } from "@/content/stories/types";

export function StoryScreens({ screens }: { screens: Story["screens"] }) {
  return (
    <section className={storySection}>
      <div className="container-x">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
          <Accent text={screens.title} />
        </h3>
        <p className={`mt-4 ${storyText}`}>{screens.text}</p>
        <figure className="mt-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-16">
            <div className="md:col-span-8">
              <BrowserShot src={screens.desktop.src} alt={screens.desktop.alt} sizes="(min-width: 768px) 66vw, 100vw" position="bottom" flat />
            </div>
            <div className="mx-auto w-[70%] md:col-span-3 md:col-start-10 md:w-full">
              <PhoneShot {...screens.phone} ratio="390/780" />
            </div>
          </div>
          <Caption>{screens.caption}</Caption>
        </figure>
      </div>
    </section>
  );
}
