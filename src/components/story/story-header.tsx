import type { ReactNode } from "react";
import { Accent } from "@/components/ui/primitives";
import type { Story } from "@/content/stories/types";

/** Breadcrumbs stay translated; the article copy below them is English. */
export function StoryHeader({ header, breadcrumbs, meta }: { header: Story["header"]; breadcrumbs: ReactNode; meta: ReactNode }) {
  return (
    <header className="pt-[calc(var(--header-h)+3rem)] pb-12">
      <div className="container-x">
        {breadcrumbs}
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-16" lang="en" dir="ltr">
          <div className="md:col-span-8">
            <p className="tag-bracket">{header.tag}</p>
            <h1 className="mt-5 font-display text-[length:var(--text-display)] font-semibold leading-[0.98] tracking-[-0.035em] text-balance">
              <Accent text={header.title} />
            </h1>
          </div>
          <div className="md:col-span-4">
            <p className="max-w-xl text-xl leading-relaxed text-paper/75">{header.intro}</p>
            {meta}
          </div>
        </div>
      </div>
    </header>
  );
}
