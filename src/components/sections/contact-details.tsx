import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Timer } from "lucide-react";
import { t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { contact, social, type ContactField } from "@/content/site";
import { asset } from "@/lib/asset";
import { TelegramIcon, WhatsappIcon, socialIcons } from "@/components/ui/brand-icons";

type Props = { lang: Locale; d: Dictionary };

function PendingTag({ label }: { label: string }) {
  return (
    <span className="ms-2 inline-block border border-dashed border-signal/60 px-1.5 py-0.5 align-middle text-[0.58rem] uppercase tracking-[0.12em] text-signal">
      {label}
    </span>
  );
}

/** Wraps content in a link only when the field is real (has href and is not a placeholder). */
function MaybeLink({ field, className, children }: { field: ContactField; className: string; children: React.ReactNode }) {
  if (field.href && !field.placeholder) {
    const external = field.href.startsWith("http");
    return (
      <a href={field.href} className={className} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </a>
    );
  }
  return <div className={className}>{children}</div>;
}

/* ---------------- Responder ---------------- */
export function ResponderCard({ lang, d }: Props) {
  const r = contact.responder;
  return (
    <div className="relative overflow-hidden border border-line/10 bg-ink-2 p-6">
      <p className="caption-mono uppercase text-paper/50">{d.contact.responderLabel}</p>
      <div className="mt-5 flex items-center gap-4">
        <div className="relative size-16 shrink-0">
          {r.photo ? (
            <Image src={asset(r.photo)} alt={t(r.name, lang)} fill sizes="64px" className="rounded-full object-cover" />
          ) : (
            <div className="grid size-16 place-items-center rounded-full border border-dashed border-signal/70 bg-ink-3" aria-hidden>
              <svg viewBox="0 0 32 32" className="size-7 text-paper/50">
                <circle cx="16" cy="12" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M6 27c1.6-5 5.4-7.5 10-7.5S24.4 22 26 27" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          )}
          <span className="absolute bottom-0.5 end-0.5 size-3.5 rounded-full border-2 border-ink-2 bg-emerald-400" aria-hidden />
        </div>
        <div>
          <p className="font-display text-lg font-medium">
            {t(r.name, lang)}
            {r.placeholder && <PendingTag label={d.contact.toBeAdded} />}
          </p>
          <p className="text-sm text-paper/60">{t(r.role, lang)} · PIXORA</p>
        </div>
      </div>
      <p className="mt-5 flex items-center gap-2 border-t border-line/10 pt-4 text-sm text-paper/75">
        <Timer className="size-4 shrink-0 text-signal" aria-hidden />
        <span className="text-paper/50">{d.contact.responseLabel}:</span> {t(contact.responseTime, lang)}
      </p>
    </div>
  );
}

/* ---------------- Channels (WhatsApp, Telegram, phone, email) ---------------- */
export function ChannelGrid({ d }: { d: Dictionary }) {
  const items: { field: ContactField; label: string; icon: React.ReactNode; accent: string }[] = [
    { field: contact.whatsapp, label: d.contact.whatsapp, icon: <WhatsappIcon className="size-6" />, accent: "group-hover:bg-emerald-500" },
    { field: contact.telegram, label: d.contact.telegram, icon: <TelegramIcon className="size-6" />, accent: "group-hover:bg-sky-500" },
    { field: contact.phone, label: d.contact.phoneLabel, icon: <Phone className="size-6" strokeWidth={1.6} aria-hidden />, accent: "group-hover:bg-signal" },
    { field: contact.email, label: d.contact.emailLabel, icon: <Mail className="size-6" strokeWidth={1.6} aria-hidden />, accent: "group-hover:bg-signal" },
  ];
  return (
    <div>
      <p className="caption-mono mb-3 uppercase text-paper/50">{d.contact.quickTitle}</p>
      <div className="grid grid-cols-2 gap-px bg-line/10">
        {items.map(({ field, label, icon, accent }) => (
          <MaybeLink key={label} field={field} className="group flex flex-col gap-4 bg-ink p-5 transition-colors hover:bg-ink-2">
            <span className={`grid size-12 place-items-center rounded-full bg-ink-3 text-paper transition-colors group-hover:text-white ${accent}`}>{icon}</span>
            <span>
              <span className="block text-xs uppercase tracking-[0.14em] text-paper/50">
                {label}
                {field.placeholder && <PendingTag label={d.contact.toBeAdded} />}
              </span>
              <span className="mt-1 block truncate text-sm text-paper/85" dir="ltr">{field.value}</span>
            </span>
          </MaybeLink>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Location with a stylised map ---------------- */
export function LocationCard({ lang, d }: Props) {
  const a = contact.address;
  return (
    <div className="grid overflow-hidden border border-line/10 bg-ink-2 md:grid-cols-[1.2fr_1fr]">
      <a href={a.mapUrl} target="_blank" rel="noopener" className="group relative block min-h-56 overflow-hidden bg-ink-3" aria-label={`${d.contact.openMap} — ${t(a.street, lang)}`}>
        {/* Abstract city map: grid streets, a diagonal avenue, a park, the pin */}
        <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full text-paper" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <rect width="400" height="260" fill="currentColor" opacity="0.03" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50 + 10} y1="0" x2={i * 50 - 30} y2="260" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 48 + 12} x2="400" y2={i * 48 + 30} stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
          ))}
          <rect x="250" y="160" width="90" height="60" rx="8" fill="#34d399" opacity="0.14" />
          <path d="M-10 230 C 120 170, 220 120, 410 40" fill="none" stroke="var(--color-signal)" strokeWidth="10" strokeOpacity="0.85" />
          <text x="40" y="196" fill="currentColor" fillOpacity="0.55" fontSize="13" fontFamily="ui-monospace, monospace" transform="rotate(-21 40 196)">
            KOMITAS AVE
          </text>
        </svg>
        <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-full rtl:translate-x-1/2">
          <span className="absolute -bottom-2 start-1/2 size-6 -translate-x-1/2 animate-ping rounded-full bg-signal/50 motion-reduce:animate-none rtl:translate-x-1/2" />
          <MapPin className="relative size-10 fill-signal text-ink drop-shadow-lg" strokeWidth={1.5} />
        </span>
        <span className="absolute bottom-3 end-3 flex items-center gap-1 bg-ink/80 px-2.5 py-1.5 text-xs text-paper backdrop-blur transition-colors group-hover:bg-signal group-hover:text-ink">
          {d.contact.openMap} <ArrowUpRight className="size-3.5 rtl:-scale-x-100" aria-hidden />
        </span>
      </a>
      <div className="flex flex-col justify-between gap-6 p-6">
        <div>
          <p className="caption-mono uppercase text-paper/50">{d.contact.mapCaption}</p>
          <p className="mt-3 font-display text-2xl font-medium">{t(a.street, lang)}</p>
          <p className="text-paper/70">{t(a.city, lang)}</p>
          {!a.building && <p className="mt-2 text-sm"><PendingTag label={d.contact.buildingPending} /></p>}
        </div>
        <div className="flex items-start gap-3 border-t border-line/10 pt-4">
          <Clock className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-paper/50">
              {d.contact.hoursLabel}
              {contact.hours.placeholder && <PendingTag label={d.contact.toBeAdded} />}
            </p>
            <p className="mt-1 text-paper/85">{t(contact.hours.value, lang)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Social links ---------------- */
export function SocialLinks({ d, compact = false }: { d: Dictionary; compact?: boolean }) {
  return (
    <ul className={compact ? "flex flex-wrap gap-2" : "grid grid-cols-2 gap-px bg-line/10 sm:grid-cols-3"}>
      {social.map((s) => {
        const Icon = socialIcons[s.key];
        const pending = !s.href;
        if (compact) {
          return (
            <li key={s.key}>
              {pending ? (
                <span title={`${s.label} — ${d.contact.toBeAdded}`} className="grid size-10 place-items-center rounded-full border border-dashed border-line/20 text-paper/40">
                  <Icon className="size-[18px]" />
                  <span className="sr-only">{s.label} — {d.contact.toBeAdded}</span>
                </span>
              ) : (
                <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="grid size-10 place-items-center rounded-full border border-line/20 text-paper/80 transition-colors hover:border-signal hover:bg-signal hover:text-ink">
                  <Icon className="size-[18px]" />
                </a>
              )}
            </li>
          );
        }
        const inner = (
          <>
            <span className={`grid size-11 shrink-0 place-items-center rounded-full ${pending ? "border border-dashed border-line/25 text-paper/45" : "bg-ink-3 text-paper group-hover:bg-signal group-hover:text-ink"} transition-colors`}>
              <Icon />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium">{s.label}</span>
              <span className="block truncate text-xs text-paper/50" dir="ltr">
                {pending ? d.contact.toBeAdded : s.handle}
              </span>
            </span>
          </>
        );
        return (
          <li key={s.key} className="bg-ink">
            {pending ? (
              <div className="flex items-center gap-3 p-4">{inner}</div>
            ) : (
              <a href={s.href} target="_blank" rel="noopener" className="group flex items-center gap-3 p-4 transition-colors hover:bg-ink-2">{inner}</a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
