import type { PillarId } from "@/content/stories/produce";

/** One look per content pillar, shared by the share bar, the shoot list and the calendar. */
export const pillarStyle: Record<PillarId, string> = {
  bouquets: "bg-[var(--color-logo-ring)] text-ivory",
  prices: "bg-gold text-charcoal",
  making: "bg-sage text-charcoal",
  care: "border border-stone text-paper",
};
