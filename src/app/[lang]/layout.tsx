import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Inter, Inter_Tight, Noto_Sans_Armenian, Noto_Serif_Armenian, Vazirmatn } from "next/font/google";
import "../globals.css";
import { isLocale, localeMeta, locales, publishedLocales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { serviceSlugs } from "@/content/services";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionRoot } from "@/components/motion/motion-root";

// Headline font: Inter Tight — compact neo-grotesque (Latin + Cyrillic). Armenian/Persian fall back to Noto Sans Armenian / Vazirmatn.
const display = Inter_Tight({ subsets: ["latin", "cyrillic"], weight: ["500", "600", "700", "800"], variable: "--font-display-face", display: "swap" });
// Editorial accent: an italic serif for one emphasised word per headline (Latin + Cyrillic; Armenian via Noto Serif Armenian).
const serif = Cormorant_Garamond({ subsets: ["latin", "cyrillic"], weight: ["500", "600"], style: ["italic", "normal"], variable: "--font-serif-face", display: "swap" });
const serifArmenian = Noto_Serif_Armenian({ subsets: ["armenian"], weight: ["500"], variable: "--font-serif-armenian", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const armenian = Noto_Sans_Armenian({ subsets: ["armenian"], weight: ["400", "500", "700"], variable: "--font-armenian", display: "swap", preload: false });
const persian = Vazirmatn({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-persian", display: "swap", preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Tab icon in every format browsers ask for: ICO (older browsers / apps), PNG, SVG, Apple touch icon.
  icons: {
    icon: [
      { url: asset("/favicon.ico"), sizes: "48x48" },
      { url: asset("/icon-32.png"), sizes: "32x32", type: "image/png" },
      { url: asset("/favicon.svg"), type: "image/svg+xml" },
    ],
    shortcut: asset("/favicon.ico"),
    apple: { url: asset("/apple-touch-icon.png"), sizes: "180x180" },
  },
  manifest: asset("/site.webmanifest"),
  ...(site.googleSiteVerification ? { verification: { google: site.googleSiteVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f2ea" },
    { media: "(prefers-color-scheme: dark)", color: "#171b1b" },
  ],
  colorScheme: "dark light",
};

/** Runs before paint: applies the saved theme (default light) and enables reveal animations only when motion is allowed. */
const motionBootstrap = `(function(){try{var d=document.documentElement;var th=localStorage.getItem('pixora-theme');d.dataset.theme=th==='dark'?'dark':'light';if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('reduce-motion')}else{d.classList.add('motion-ok')}}catch(e){}})();`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const meta = localeMeta[lang];

  const services = serviceSlugs.map((slug) => ({ slug, name: dict.services[slug].name }));
  const languages = publishedLocales.includes(lang) ? publishedLocales : [...publishedLocales, lang];

  return (
    <html
      lang={meta.htmlLang}
      data-theme="light"
      dir={meta.dir}
      className={`${display.variable} ${serif.variable} ${serifArmenian.variable} ${inter.variable} ${armenian.variable} ${persian.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body className="min-h-dvh bg-ink text-paper">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
        >
          {dict.nav.skip}
        </a>
        <Header
          lang={lang}
          nav={dict.nav}
          services={services}
          languages={languages.map((l) => ({ code: l, label: localeMeta[l].label, short: localeMeta[l].short }))}
        />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={dict} />
        <MotionRoot />
      </body>
    </html>
  );
}
