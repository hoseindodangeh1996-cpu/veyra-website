"use client";

import { useState } from "react";
import { storySection, storyText, storyTitle } from "@/components/story/parts";
import { Accent } from "@/components/ui/primitives";
import type { Room, Story } from "@/content/stories/types";

type Status = keyof Story["floorPlan"]["status"];

const statusOf = ({ free, capacity }: Room): Status => (free === 0 ? "full" : free / capacity >= 0.5 ? "good" : "limited");

const fill: Record<Status, string> = {
  good: "bg-forest/10 border-transparent",
  limited: "bg-gold/[0.18] border-transparent",
  full: "bg-stone/[0.14] border-dashed border-stone",
};
const dot: Record<Status, string> = {
  good: "border-[var(--color-logo-ring)] bg-[var(--color-logo-ring)]",
  limited: "border-gold bg-gold",
  full: "border-stone bg-stone",
};

/** Small interactive floor plan with demo data. Numbers are server-rendered, so it reads without JS. */
export function FloorPlanDemo({ plan }: { plan: Story["floorPlan"] }) {
  const [selected, setSelected] = useState(plan.defaultRoom);
  const [preview, setPreview] = useState<string | null>(null);
  const shown = plan.rooms.find((r) => r.id === (preview ?? selected)) ?? plan.rooms[0];
  const shownStatus = statusOf(shown);

  const roomButton = (room: Room) => {
    const status = statusOf(room);
    const isSelected = room.id === selected;
    return (
      <button
        key={room.id}
        type="button"
        aria-pressed={isSelected}
        aria-label={`${room.name}, ${room.free} of ${room.capacity} beds free, ${plan.status[status].toLowerCase()}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPreview(room.id)}
        onPointerLeave={() => setPreview(null)}
        onClick={() => {
          setSelected(room.id);
          setPreview(null);
        }}
        className={`flex aspect-[4/5] min-w-0 cursor-pointer flex-col items-center justify-center gap-2 border transition-colors duration-200 hover:border-paper/40 md:aspect-[5/4] ${fill[status]} ${isSelected ? "ring-2 ring-signal ring-inset" : ""}`}
      >
        <span className="caption-mono text-stone">{room.name}</span>
        <span className="font-display text-2xl tabular-nums md:text-4xl">
          {room.free} / {room.capacity}
        </span>
        <span className="flex gap-1" aria-hidden>
          {Array.from({ length: room.capacity }, (_, i) => (
            <span key={i} className={`size-2 rounded-full border ${i < room.free ? dot[status] : status === "full" ? "border-stone" : dot[status].split(" ")[0]}`} />
          ))}
        </span>
      </button>
    );
  };

  const half = Math.ceil(plan.rooms.length / 2);

  return (
    <section className={`bg-ink-2 ${storySection}`}>
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-16">
          <h2 className={`md:col-span-6 ${storyTitle}`}>
            <Accent text={plan.title} />
          </h2>
          <p className={`md:col-span-5 md:col-start-8 ${storyText}`}>{plan.text}</p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="grid grid-cols-3 gap-1 self-start border border-line/15 bg-ink p-2 md:col-span-8 md:p-4">
            {plan.rooms.slice(0, half).map(roomButton)}
            <div className="caption-mono col-span-3 flex h-10 items-center justify-center uppercase text-stone md:h-16">{plan.corridor}</div>
            {plan.rooms.slice(half).map(roomButton)}
          </div>

          <div aria-live="polite" className="min-h-[20rem] md:col-span-4">
            <p className="font-display text-3xl font-medium tracking-[-0.02em]">{shown.name}</p>
            <p className="mt-3 text-lg tabular-nums">
              {shown.free} of {shown.capacity} beds free
            </p>
            <p className="mt-2 flex items-center gap-2 text-paper/75">
              <span aria-hidden className={`size-3 border ${dot[shownStatus]}`} />
              {plan.status[shownStatus]}
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-line/15 pt-5">
              {(Object.keys(plan.status) as Status[]).map((s) => (
                <li key={s} className="caption-mono flex items-center gap-2 text-stone">
                  <span aria-hidden className={`size-2 rounded-full border ${dot[s]}`} />
                  {plan.status[s]}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone">{plan.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
