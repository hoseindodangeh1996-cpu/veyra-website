import type { Story } from "@/content/stories/types";

export function StoryFacts({ facts }: { facts: Story["facts"] }) {
  return (
    <div className="container-x">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line/15 py-6 md:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.term}>
            <dt className="caption-mono uppercase text-stone">{fact.term}</dt>
            <dd className="mt-2 font-display text-lg">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
