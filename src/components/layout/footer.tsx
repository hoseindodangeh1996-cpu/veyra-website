import Link from "next/link";
import { Logo, Wordmark } from "@/components/ui/logo";
import { serviceSlugs } from "@/content/services";
import { contact } from "@/content/site";
import { t } from "@/i18n/config";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { TelegramIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { SocialLinks } from "@/components/sections/contact-details";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const href = (p = "") => `/${lang}${p}`;
  return (
    <footer className="relative overflow-hidden border-t border-line/10 bg-ink">
      <div className="container-x grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo className="text-paper" />
          <p className="mt-6 max-w-sm text-paper/60">{dict.footer.tagline}</p>
        </div>
        <nav aria-label={dict.footer.services} className="md:col-span-3">
          <h2 className="eyebrow mb-5">{dict.footer.services}</h2>
          <ul className="space-y-2.5 text-sm">
            {serviceSlugs.map((s) => (
              <li key={s}>
                <Link href={href(`/services/${s}`)} className="link-line text-paper/75 hover:text-paper">{dict.services[s].name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={dict.footer.company} className="md:col-span-2">
          <h2 className="eyebrow mb-5">{dict.footer.company}</h2>
          <ul className="space-y-2.5 text-sm">
            {[
              ["/studio", dict.nav.studio],
              ["/work", dict.nav.work],
              ["/blog", dict.nav.blog],
              ["/about", dict.nav.about],
              ["/contact", dict.nav.contact],
            ].map(([p, label]) => (
              <li key={p}><Link href={href(p)} className="link-line text-paper/75 hover:text-paper">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <h2 className="eyebrow mb-5">{dict.footer.contact}</h2>
          <ul className="space-y-3 text-sm text-paper/75">
            {[
              { icon: <WhatsappIcon className="size-4" />, f: contact.whatsapp, label: dict.contact.whatsapp },
              { icon: <TelegramIcon className="size-4" />, f: contact.telegram, label: dict.contact.telegram },
              { icon: <Phone className="size-4" aria-hidden />, f: contact.phone, label: dict.contact.phoneLabel },
              { icon: <Mail className="size-4" aria-hidden />, f: contact.email, label: dict.contact.emailLabel },
            ].map(({ icon, f, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-3 text-signal">{icon}</span>
                {f.href && !f.placeholder ? (
                  <a href={f.href} className="link-line hover:text-paper" dir="ltr">{f.value}</a>
                ) : (
                  <span title={`${label} — ${dict.contact.toBeAdded}`}><span dir="ltr">{f.value}</span> <span className="text-[0.6rem] uppercase tracking-[0.12em] text-signal/80">· {dict.contact.toBeAdded}</span></span>
                )}
              </li>
            ))}
            <li className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-3 text-signal"><MapPin className="size-4" aria-hidden /></span>
              <a href={contact.address.mapUrl} target="_blank" rel="noopener" className="link-line hover:text-paper">{t(contact.address.street, lang)}, {t(contact.address.city, lang)}</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-3 text-signal"><Clock className="size-4" aria-hidden /></span>
              {t(contact.hours.value, lang)}
            </li>
          </ul>
          <div className="mt-6">
            <SocialLinks d={dict} compact />
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none overflow-hidden" dir="ltr">
        <div className="flex translate-y-[14%] justify-center px-[var(--gutter)] text-line/[0.05] [--color-logo-ring:color-mix(in_oklab,var(--color-line)_5%,transparent)]">
          <Wordmark className="h-auto w-full max-w-[96rem]" title="" />
        </div>
      </div>

      <div className="container-x flex flex-col gap-2 border-t border-line/10 py-6 text-xs text-paper/45 md:flex-row md:justify-between">
        <p>© 2026 PIXORA. {dict.footer.rights}</p>
        <p>{dict.footer.placeholderNote}</p>
      </div>
    </footer>
  );
}
