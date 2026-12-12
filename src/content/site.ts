import type { L } from "@/i18n/config";

/**
 * Business information — EDIT HERE.
 *
 * Every field with `placeholder: true` is shown on the site with a small
 * "to be added" tag and is NOT clickable, so nobody can email or call a fake
 * address. When you fill in the real value, add `href` and set
 * `placeholder: false`. Nothing here is invented: unknown values are marked.
 */

export type ContactField = { value: string; href: string | null; placeholder: boolean };

export const contact = {
  // e.g. { value: "hello@yourdomain.am", href: "mailto:hello@yourdomain.am", placeholder: false }
  email: { value: "hello@pixora.am", href: null, placeholder: true } as ContactField,
  // e.g. { value: "+374 99 123 456", href: "tel:+37499123456", placeholder: false }
  phone: { value: "+374 •• ••• •••", href: null, placeholder: true } as ContactField,
  // e.g. href: "https://wa.me/37499123456"
  whatsapp: { value: "+374 •• ••• •••", href: null, placeholder: true } as ContactField,
  // e.g. { value: "@pixora_studio", href: "https://t.me/pixora_studio", placeholder: false }
  telegram: { value: "@pixora", href: null, placeholder: true } as ContactField,

  address: {
    street: {
      en: "Komitas Avenue",
      hy: "Կոմիտասի պողոտա",
      ru: "проспект Комитаса",
      fa: "خیابان کومیتاس",
    } as L,
    city: { en: "Yerevan, Armenia", hy: "Երևան, Հայաստան", ru: "Ереван, Армения", fa: "ایروان، ارمنستان" } as L,
    // Building number / floor still missing → placeholder.
    building: null as string | null,
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Komitas+Avenue+Yerevan",
  },

  // Placeholder working hours — confirm before launch.
  hours: {
    value: { en: "Mon–Fri · 10:00–19:00", hy: "Երկ–Ուրբ · 10:00–19:00", ru: "Пн–Пт · 10:00–19:00", fa: "دوشنبه تا جمعه · ۱۰:۰۰ تا ۱۹:۰۰" } as L,
    placeholder: true,
  },

  // Person who answers inquiries. Put a photo in /public/team/ and set `photo: "/team/name.webp"`.
  responder: {
    name: { en: "Your contact person", hy: "Ձեր կոնտակտային անձը", ru: "Ваш контактный менеджер", fa: "مسئول پاسخگویی شما" } as L,
    role: { en: "Project lead", hy: "Նախագծի ղեկավար", ru: "Руководитель проектов", fa: "مدیر پروژه" } as L,
    photo: null as string | null,
    placeholder: true,
  },

  // Typical reply time shown next to the form.
  responseTime: {
    en: "Usually within 24 hours on business days",
    hy: "Սովորաբար 24 ժամվա ընթացքում՝ աշխատանքային օրերին",
    ru: "Обычно в течение 24 часов в рабочие дни",
    fa: "معمولاً ظرف ۲۴ ساعت در روزهای کاری",
  } as L,
};

export type SocialKey = "instagram" | "facebook" | "linkedin" | "youtube" | "tiktok" | "behance";

/** Social profiles. Empty href = shown as "to be added" and excluded from schema sameAs. */
export const social: { key: SocialKey; label: string; handle: string; href: string }[] = [
  { key: "instagram", label: "Instagram", handle: "@pixora", href: "" },
  { key: "facebook", label: "Facebook", handle: "PIXORA", href: "" },
  { key: "linkedin", label: "LinkedIn", handle: "PIXORA", href: "" },
  { key: "youtube", label: "YouTube", handle: "@pixora", href: "" },
  { key: "tiktok", label: "TikTok", handle: "@pixora", href: "" },
  { key: "behance", label: "Behance", handle: "pixora", href: "" },
];

export const site = {
  name: "PIXORA",
  /** Production URL incl. base path. Set NEXT_PUBLIC_SITE_URL in .env.local / hosting. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),

  /** Used in structured data only when not a placeholder. */
  email: contact.email.placeholder ? null : contact.email.value,
  phone: contact.phone.placeholder ? null : contact.phone.value,
  /** Full postal address for schema.org — only when complete and verified. */
  address: null as null | { street: string; city: string; postalCode: string; country: string },
  city: "Yerevan",
  country: "AM",

  social,

  /** Analytics / verification — leave empty until configured. */
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  googleSiteVerification: process.env.GOOGLE_SITE_VERIFICATION ?? "",
};
