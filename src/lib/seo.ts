import type { Metadata } from "next";
import { defaultLocale, isPublished, localeMeta, publishedLocales, type Locale } from "@/i18n/config";
import { site } from "@/content/site";

/** Localized path: localePath("hy", "/services") -> "/hy/services" */
export function localePath(locale: Locale, path = "") {
  const clean = path === "/" ? "" : path;
  return `/${locale}${clean}`;
}

export function absoluteUrl(path: string) {
  return `${site.url}${path}`;
}

/** hreflang map for published locales + x-default. */
export function languageAlternates(path: string) {
  const languages: Record<string, string> = {};
  for (const l of publishedLocales) languages[localeMeta[l].htmlLang] = absoluteUrl(localePath(l, path));
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));
  return languages;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const published = isPublished(locale);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: published ? languageAlternates(path) : undefined,
    },
    robots: published ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: publishedLocales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* ---------- Structured data (schema.org) ---------- */

export function organizationSchema(locale: Locale, description: string) {
  const sameAs = site.social.map((s) => s.href).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#organization`,
    name: site.name,
    slogan: "We Build Brands.",
    description,
    url: absoluteUrl(localePath(locale)),
    logo: absoluteUrl("/logo.svg"),
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    // Address is emitted only when a real address is configured in src/content/site.ts.
    ...(site.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            postalCode: site.address.postalCode,
            addressCountry: site.address.country,
          },
        }
      : {}),
    areaServed: [{ "@type": "Country", name: "Armenia" }, "Worldwide"],
    knowsLanguage: publishedLocales.map((l) => localeMeta[l].htmlLang),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function serviceSchema({ locale, path, name, description }: { locale: Locale; path: string; name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(localePath(locale, path)),
    serviceType: name,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Armenia" },
    inLanguage: localeMeta[locale].htmlLang,
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function blogPostingSchema({
  locale,
  path,
  title,
  description,
  date,
  author,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  date: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: "en",
    url: absoluteUrl(localePath(locale, path)),
    mainEntityOfPage: absoluteUrl(localePath(locale, path)),
    author: { "@type": "Organization", name: author },
    publisher: { "@id": `${site.url}/#organization` },
  };
}
