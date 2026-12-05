import type { SocialKey } from "@/content/site";

/**
 * Simple, recognisable brand glyphs drawn for this site (not official logo files).
 * 24×24, `currentColor`, so they follow the theme.
 */
type IconProps = { className?: string };

const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function InstagramIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M14.5 21v-7.5h2.6l.4-3h-3v-1.9c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8.9v3h2.6V21" />
    </svg>
  );
}

export function LinkedinIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5V17M7.5 7.3v.1M11 17v-6.5M11 13.5c0-1.8 1.2-3 2.8-3s2.7 1 2.7 3V17" />
    </svg>
  );
}

export function YoutubeIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TiktokIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M14 3v11.3a3.7 3.7 0 1 1-3.7-3.7" />
      <path d="M14 3c.4 2.6 2.1 4.3 4.8 4.6" />
    </svg>
  );
}

export function BehanceIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3 6.5h4.6a2.6 2.6 0 0 1 0 5.2H3zM3 11.7h5.2a2.9 2.9 0 0 1 0 5.8H3zM3 6.5v11" />
      <path d="M14.2 13.6h6.6a3.3 3.3 0 1 0-1 2.7M15.4 7.8h4.2" />
    </svg>
  );
}

export function TelegramIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M21 4.5 2.8 11.4c-.8.3-.8 1.4 0 1.6l4.5 1.4 1.7 5.3c.2.6 1 .8 1.4.3l2.5-2.5 4.6 3.4c.6.4 1.4.1 1.5-.6L21.9 5.6c.2-.8-.5-1.4-.9-1.1Z" />
      <path d="m7.3 14.4 10.2-6.7-7.8 8" />
    </svg>
  );
}

export function WhatsappIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3.5 20.5 4.8 16A8.6 8.6 0 1 1 8 19.3z" />
      <path d="M9 8.4c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.1.7l-.6.7c.6 1.2 1.6 2.2 2.8 2.8l.7-.6c.2-.2.5-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.4.8-.6.4-1.6.6-2.5.3-2.4-.8-4.3-2.7-5.1-5.1-.3-.9-.1-1.9.3-2.5Z" />
    </svg>
  );
}

export const socialIcons: Record<SocialKey, (p: IconProps) => React.ReactElement> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  youtube: YoutubeIcon,
  tiktok: TiktokIcon,
  behance: BehanceIcon,
};
