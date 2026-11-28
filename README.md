# Chikitsa ERP — marketing website

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS v4 · TypeScript strict.
Spec: [`CHIKITSA-WEBSITE-BUILD-SPEC.md`](CHIKITSA-WEBSITE-BUILD-SPEC.md) · Plan and progress: [`PLAN.md`](PLAN.md) · Visual reference: `reference/prototype.dc.html`.

## Setup

```bash
corepack enable          # or, without admin rights: corepack enable --install-directory "$(npm config get prefix)" pnpm
pnpm install
cp .env.example .env.local
pnpm dev                 # http://localhost:3000
```

| Script | What it does |
|---|---|
| `pnpm dev` / `pnpm build` / `pnpm start` | Next.js dev, production build, production server |
| `pnpm lint` / `pnpm typecheck` | ESLint, `tsc --noEmit` |
| `pnpm format` / `pnpm format:check` | Prettier (with Tailwind class sorting) |

## Where things live

| Path | Contents |
|---|---|
| `app/(site)/` | Marketing pages (share header/footer via `SiteChrome`) |
| `app/sitemap.ts`, `robots.ts`, `manifest.ts`, `icon.svg`, `apple-icon.tsx`, `logo-512.png/` | SEO + brand assets (512px PNG is for Google Business Profile and schema `logo`) |
| `content/seed/*.json` | All copy until Sanity lands (Phase 3) |
| `lib/content/` | Content access layer: pages call `getSiteSettings()`, `getFaqs()`… — never the JSON directly |
| `lib/seo.ts`, `lib/schema.ts` | `buildMetadata()` and JSON-LD builders |
| `components/layout/` | Header, mobile menu (lazy-loaded dialog), footer, scroll progress |
| `components/fx/` | `Reveal`, `GlowCard`, grid + aurora background |
| `app/globals.css` | Design tokens (spec §4.1) and brand utilities: `glass`, `glow-card`, `btn`, `h1`, `eyebrow`… |

## Rules that matter

- **Performance budget:** home first-load JS < 180 kB gzipped. Keep sections as server components; only interactive pieces are `"use client"`. Load heavy libraries (Motion, GSAP, three.js) inside the islands that need them, never globally.
- **Don't wrap above-the-fold content in `<Reveal>`.** The H1 must stay the LCP element and paint on the first frame.
- **Breakpoints:** `sm` 640, `nav` 920 (desktop nav), `wide` 1080 (two-column splits).
- **Content honesty (spec §15):** mock numbers are labelled "Sample data"; "HIPAA-grade", never "HIPAA certified"; unreleased features carry `<RoadmapBadge />`.
- **NAP:** company name, address, phone and email come only from `siteSettings` and must match Google Business Profile exactly. Empty fields are left out of the page and JSON-LD; nothing is invented.

## Launch checklist (filled in during Phase 6)

- Google Business Profile "Website" field: `https://<domain>/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- Search Console: set `NEXT_PUBLIC_GSC_VERIFICATION`, deploy, verify, submit `/sitemap.xml`
