"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, Globe, Menu, X, ArrowUpRight, Moon, Sun } from "lucide-react";
import { Wordmark } from "@/components/ui/logo";
import type { Locale } from "@/i18n/config";

type NavLabels = {
  home: string; services: string; allServices: string; studio: string; work: string; blog: string;
  about: string; contact: string; startProject: string; menu: string; close: string; language: string;
  themeLight: string; themeDark: string;
};

type NavKey = "services" | "studio" | "work" | "blog" | "about" | "contact";

/* ---------- Theme (stored on <html data-theme>, persisted in localStorage) ---------- */
function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function ThemeToggle({ labels }: { labels: { light: string; dark: string } }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("pixora-theme", next); } catch {}
      }}
      aria-label={theme === "dark" ? labels.light : labels.dark}
      title={theme === "dark" ? labels.light : labels.dark}
      className="grid size-9 place-items-center text-paper/80 transition-colors hover:text-signal"
    >
      {theme === "dark" ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </button>
  );
}

export function Header({
  lang,
  nav,
  services,
  languages,
}: {
  lang: Locale;
  nav: NavLabels;
  services: { slug: string; name: string }[];
  languages: { code: Locale; label: string; short: string }[];
}) {
  const pathname = usePathname() ?? `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [spy, setSpy] = useState<NavKey | null>(null);

  // Header background + scroll progress line (written straight to the DOM, no re-render per frame).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  // Scroll spy: the section crossing the middle of the screen decides which menu item is underlined.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const visible = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target as HTMLElement);
          else visible.delete(e.target as HTMLElement);
        }
        const last = els.filter((el) => visible.has(el)).pop();
        setSpy((last?.dataset.nav as NavKey | undefined) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // Close menus on navigation (state adjusted during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setLangOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); setLangOpen(false); }
    };
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("click", onClick); };
  }, [open]);

  const href = (p = "") => `/${lang}${p}`;
  const switchTo = (code: Locale) => {
    const parts = pathname.split("/");
    parts[1] = code;
    return parts.join("/") || `/${code}`;
  };
  const isActive = (p: string) => pathname === href(p) || pathname.startsWith(href(p) + "/");
  const pageKey = (["services", "studio", "work", "blog", "about", "contact"] as NavKey[]).find((k) => isActive(`/${k}`)) ?? null;
  const activeKey: NavKey | null = spy ?? pageKey;
  const underline = (key: NavKey) => (
    <span
      aria-hidden
      className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 bg-signal transition-transform duration-500 ease-[var(--ease-out-expo)] ltr:origin-left rtl:origin-right ${
        activeKey === key ? "scale-x-100" : "scale-x-0"
      }`}
    />
  );

  const links = [
    { p: "/studio", label: nav.studio },
    { p: "/work", label: nav.work },
    { p: "/blog", label: nav.blog },
    { p: "/about", label: nav.about },
    { p: "/contact", label: nav.contact },
  ];
  const current = languages.find((l) => l.code === lang);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500 ${
        scrolled || open ? "border-b border-line/10 bg-ink" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href={href()} aria-label="PIXORA — home" className="relative z-10 text-paper">
          <Wordmark className="h-[1.35rem] w-auto" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <Link
              href={href("/services")}
              className={`relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.78rem] uppercase tracking-[0.12em] transition-colors hover:text-paper ${activeKey === "services" ? "text-paper" : "text-paper/70"}`}
            >
              {underline("services")}
              {nav.services}
              <ChevronDown className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute start-0 top-full w-80 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <ul className="border border-line/10 bg-ink-2 p-2">
                {services.map((s, i) => (
                  <li key={s.slug}>
                    <Link
                      href={href(`/services/${s.slug}`)}
                      className="flex items-baseline gap-3 px-3 py-2.5 text-sm text-paper/80 transition-colors hover:bg-line/5 hover:text-paper"
                    >
                      <span className="font-display text-[0.65rem] text-signal">0{i + 1}</span>
                      {s.name}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-line/10 pt-1">
                  <Link href={href("/services")} className="flex items-center justify-between px-3 py-2.5 text-xs uppercase tracking-[0.14em] text-stone hover:text-paper">
                    {nav.allServices} <ArrowUpRight className="size-3.5 rtl:-scale-x-100" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {links.map((l) => (
            <Link
              key={l.p}
              href={href(l.p)}
              aria-current={isActive(l.p) ? "page" : undefined}
              className={`relative whitespace-nowrap px-2.5 py-2 text-[0.78rem] uppercase tracking-[0.12em] transition-colors hover:text-paper ${activeKey === l.p.slice(1) ? "text-paper" : "text-paper/70"}`}
            >
              {underline(l.p.slice(1) as NavKey)}
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle labels={{ light: nav.themeLight, dark: nav.themeDark }} />
          {/* Language switcher */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={nav.language}
              className="flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium tracking-[0.12em] text-paper/80 hover:text-paper"
            >
              <Globe className="size-3.5" aria-hidden />
              {current?.short}
            </button>
            {langOpen && (
              <ul role="listbox" aria-label={nav.language} className="absolute end-0 top-full mt-2 w-44 border border-line/10 bg-ink-2 p-1.5">
                {languages.map((l) => (
                  <li key={l.code} role="option" aria-selected={l.code === lang}>
                    <Link
                      href={switchTo(l.code)}
                      hrefLang={l.code}
                      lang={l.code}
                      className={`flex items-center justify-between px-3 py-2 text-sm hover:bg-line/5 ${l.code === lang ? "text-signal" : "text-paper/80"}`}
                    >
                      {l.label}
                      <span className="text-[0.65rem] tracking-[0.14em] text-stone">{l.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            href={href("/contact")}
            className="hidden items-center gap-2 whitespace-nowrap bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-signal xl:inline-flex"
          >
            {nav.startProject}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>

          <button
            type="button"
            className="p-2 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.close : nav.menu}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Scroll timeline: thin orange line that fills as the page is scrolled */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)-2px)] h-0.5 bg-line/10" />
      <span
        ref={progressRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[calc(var(--header-h)-2px)] h-0.5 bg-signal ltr:origin-left rtl:origin-right"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-line/10 bg-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex flex-col py-8">
          <Link href={href("/services")} className="font-display py-3 text-3xl">{nav.services}</Link>
          <ul className="mb-4 border-s border-line/10 ps-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={href(`/services/${s.slug}`)} className="block py-2 text-paper/70 hover:text-paper">{s.name}</Link>
              </li>
            ))}
          </ul>
          {links.map((l) => (
            <Link key={l.p} href={href(l.p)} className="font-display py-3 text-3xl">{l.label}</Link>
          ))}
          <Link href={href("/contact")} className="mt-8 inline-flex items-center justify-center gap-2 bg-signal px-5 py-4 font-medium text-ink">
            {nav.startProject} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </nav>
      </div>
    </header>
  );
}
