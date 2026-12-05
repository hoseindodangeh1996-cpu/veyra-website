/**
 * Locale configuration.
 *
 * - `published` locales are listed in the language switcher, hreflang tags and sitemap.
 * - Persian (fa) is published (RTL). To hide it again (switcher, hreflang,
 *   sitemap, plus noindex) set NEXT_PUBLIC_PUBLISH_FA=false.
 */
export const locales = ["en", "hy", "ru", "fa"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

const faPublished = process.env.NEXT_PUBLIC_PUBLISH_FA !== "false";

export const publishedLocales: Locale[] = faPublished
  ? ["en", "hy", "ru", "fa"]
  : ["en", "hy", "ru"];

export const localeMeta: Record<
  Locale,
  { label: string; short: string; dir: "ltr" | "rtl"; ogLocale: string; htmlLang: string }
> = {
  en: { label: "English", short: "EN", dir: "ltr", ogLocale: "en_US", htmlLang: "en" },
  hy: { label: "Հայերեն", short: "ՀՅ", dir: "ltr", ogLocale: "hy_AM", htmlLang: "hy" },
  ru: { label: "Русский", short: "RU", dir: "ltr", ogLocale: "ru_RU", htmlLang: "ru" },
  fa: { label: "فارسی", short: "FA", dir: "rtl", ogLocale: "fa_IR", htmlLang: "fa" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function isPublished(locale: Locale) {
  return publishedLocales.includes(locale);
}

/** Localized string with English as the required fallback. */
export type L = { en: string } & Partial<Record<Exclude<Locale, "en">, string>>;

export function t(value: L, locale: Locale): string {
  return value[locale] ?? value.en;
}
