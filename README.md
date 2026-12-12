# PIXORA — We Build Brands.

Multilingual website for PIXORA, a creative, digital and technology agency in Armenia.
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP / ScrollTrigger · Lucide.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /en, /hy or /ru by browser language)
npm run lint
npm run build && npm start
```

Optional `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.am   # used for canonical, hreflang, sitemap, OG
NEXT_PUBLIC_GA4_ID=                           # not wired yet (see "Not done")
GOOGLE_SITE_VERIFICATION=                     # Search Console meta tag
NEXT_PUBLIC_PUBLISH_FA=                       # Persian is published by default; set false to hide it
```

## Live preview (GitHub Pages)

Every push to `main` builds a static copy of the site and publishes it to GitHub Pages
(`.github/workflows/pages.yml`). Locally: `npm run build:pages` → `./out`.

The static copy has no server, so: the locale redirect is a small `index.html` script,
the contact form shows "not delivered", and images are not resized on the fly.
The full version (with the API route and image optimisation) is `npm run build && npm start`.

## Structure

```
src/
  app/[lang]/            all pages (home, services, services/[slug], studio, work, work/[slug], about, contact)
  app/api/inquiry/       contact form endpoint (validation only — no email delivery yet)
  app/sitemap.ts         multilingual sitemap with hreflang alternates
  app/robots.ts
  proxy.ts               locale redirect for URLs without a language prefix
  i18n/config.ts         locales, published locales, RTL/LTR
  i18n/dictionaries/     en.ts (source), hy.ts, ru.ts, fa.ts (drafts for native review)
  content/               EDITABLE DATA: site.ts, services.ts, equipment.ts, projects.ts, media.ts (photos + credits)
  components/            layout, ui, motion, sections
docs/SEO-KEYWORDS.md     per-language keyword hypotheses
```

### Adding real content
- **Equipment**: edit `src/content/equipment.ts` — add photo to `public/studio/`, real model name, verified specs, `placeholder: false`.
- **Projects**: edit `src/content/projects.ts` — `kind` is "client", "product" or "concept"; screenshots in `public/work/shots/`; `results` only if verified.
- **Copy**: edit dictionaries; TypeScript errors if a locale misses a key.
- **Photos**: `src/content/media.ts` lists the sample stock photos (CC0 / CC BY-SA 4.0), stored in `public/studio/samples/` and tagged "Sample photo" on the site. Replace each with your own studio photo in `public/studio/` and set `sample: false`. Keep the CC BY-SA credits on the Studio page while those photos are used.
- **Portfolio screenshots**: `public/work/shots/` — taken from the real projects (hostel site, Seyed Color, Yerevan New Tab, Բաժանիր, translator, PDF toolkit, SEO hub, background remover). Warehouse automation, invoice reconciliation and voice2excel still need screenshots.

## Placeholders requiring business information
| Item | Where |
|---|---|
| Email, phone, WhatsApp, Telegram, hours, contact person, reply time | `src/content/site.ts` → `contact` (fields with `placeholder: true` show a "to be added" tag and are not clickable) |
| Studio building number (street: Komitas Avenue) | `src/content/site.ts` → `contact.address.building` |
| Address / studio location | `src/content/site.ts` (`null` = hidden, omitted from schema) |
| Social media links (Instagram, Facebook, LinkedIn, YouTube, TikTok, Behance) | `src/content/site.ts` → `social` |
| Production domain | `NEXT_PUBLIC_SITE_URL` |
| Equipment models, photos, specs | `src/content/equipment.ts` |
| AI software subscriptions list | `src/content/equipment.ts` |
| Portfolio projects (all 4 are concepts) | `src/content/projects.ts` |
| Team profiles / photos | About page |
| All photography & video | every `MediaPlaceholder` |

## Implemented
- 11 page types × 4 locales, localized nav/titles/meta, language switcher, RTL for Persian.
- Canonical, hreflang (+x-default), OG/Twitter, generated OG image, sitemap, robots, breadcrumbs.
- JSON-LD: ProfessionalService (no address until real), Service, BreadcrumbList.
- Motion: hero word reveal, cinematic studio teaser (cross-fading photos, Ken Burns, pause control), ScrollTrigger process timeline, scroll reveals, hover/clip reveals, cursor follower, page fade. All respect `prefers-reduced-motion`; content is visible without JS.
- Contact form with client + server validation, honeypot, accessible errors.

## Not done / honest status
- **Email delivery is not configured** — the form validates and tells the user it was not sent. Add a provider in `src/app/api/inquiry/route.ts`.
- **GA4 not installed**; Search Console verification only via env tag. Nothing is indexed or tracked yet.
- **LocalBusiness schema / Google Business Profile** waits for a real address.
- Armenian, Russian and Persian copy are **drafts** — need native-speaker review. Persian is published (RTL).
- Hero teaser and studio images are **sample stock photos**, not PIXORA's studio.
- Lottie / Rive / Three.js were not used — no animation assets exist yet and SVG/CSS/GSAP covered the needs.
- URL slugs are English in all locales (localized slugs can be added later).
