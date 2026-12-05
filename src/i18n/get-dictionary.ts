import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  hy: () => import("./dictionaries/hy").then((m) => m.default),
  ru: () => import("./dictionaries/ru").then((m) => m.default),
  fa: () => import("./dictionaries/fa").then((m) => m.default),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}

export type { Dictionary };
