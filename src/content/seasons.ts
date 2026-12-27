/**
 * SEASONAL ACCENTS for the homepage hero (behind the orbiting orbs).
 *
 * Deliberately quiet: each season only changes the soft background glow and,
 * in winter / Christmas, adds a few slow, muted snowflakes. The page keeps its
 * ivory editorial look all year.
 *
 * The theme is chosen in the visitor's browser from today's date, so the static
 * site switches by itself. Occasions win over the season they fall in.
 * Preview any theme with ?season=<id>, e.g. /en/?season=spring
 */

export type SeasonId = "christmas" | "winter" | "spring" | "summer" | "autumn";

export type SeasonStyle = {
  /** two soft glow colours (CSS colours with alpha) */
  glow: [string, string];
  /** sparse falling flakes; colour is muted so it reads on ivory */
  snow: false | { density: number; color: string };
};

/** month is 1-12; ranges may wrap the new year */
const occasions: { id: SeasonId; from: [number, number]; to: [number, number] }[] = [
  { id: "christmas", from: [12, 15], to: [1, 7] },
];

function inRange(m: number, d: number, from: [number, number], to: [number, number]) {
  const v = m * 100 + d;
  const a = from[0] * 100 + from[1];
  const b = to[0] * 100 + to[1];
  return a <= b ? v >= a && v <= b : v >= a || v <= b;
}

export function seasonFor(date: Date): SeasonId {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  for (const o of occasions) if (inRange(m, d, o.from, o.to)) return o.id;
  if (m === 12 || m <= 2) return "winter";
  if (m <= 5) return "spring";
  if (m <= 8) return "summer";
  return "autumn";
}

export const seasonIds: SeasonId[] = ["christmas", "winter", "spring", "summer", "autumn"];

export const seasonStyles: Record<SeasonId, SeasonStyle> = {
  christmas: { glow: ["rgb(201 164 106 / 0.22)", "rgb(15 61 41 / 0.10)"], snow: { density: 46, color: "130 147 139" } },
  winter: { glow: ["rgb(150 175 190 / 0.18)", "rgb(130 147 139 / 0.12)"], snow: { density: 36, color: "120 140 150" } },
  spring: { glow: ["rgb(130 147 139 / 0.20)", "rgb(220 175 180 / 0.14)"], snow: false },
  summer: { glow: ["rgb(220 190 142 / 0.24)", "rgb(130 147 139 / 0.10)"], snow: false },
  autumn: { glow: ["rgb(190 130 80 / 0.16)", "rgb(201 164 106 / 0.16)"], snow: false },
};
