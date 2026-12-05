import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales, publishedLocales, type Locale } from "@/i18n/config";

/** Redirect locale-less URLs (e.g. "/" or "/services") to the best published locale. */
function pickLocale(req: NextRequest): Locale {
  const header = req.headers.get("accept-language") ?? "";
  const prefs = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const p of prefs) {
    const match = publishedLocales.find((l) => l === p.lang);
    if (match) return match;
  }
  return defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API, and any file with an extension (robots.txt, sitemap.xml, images…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
