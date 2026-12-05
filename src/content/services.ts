export const serviceSlugs = [
  "branding-design",
  "content-production",
  "web-software-development",
  "seo-digital-marketing",
  "business-automation",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

/** Visual + structural config. Text lives in the locale dictionaries. */
export const serviceConfig: Record<ServiceSlug, { index: string; icon: "pen" | "camera" | "code" | "search" | "cog"; related: ServiceSlug[] }> = {
  "branding-design": { index: "01", icon: "pen", related: ["content-production", "web-software-development"] },
  "content-production": { index: "02", icon: "camera", related: ["branding-design", "seo-digital-marketing"] },
  "web-software-development": { index: "03", icon: "code", related: ["business-automation", "seo-digital-marketing"] },
  "seo-digital-marketing": { index: "04", icon: "search", related: ["web-software-development", "content-production"] },
  "business-automation": { index: "05", icon: "cog", related: ["web-software-development", "seo-digital-marketing"] },
};
