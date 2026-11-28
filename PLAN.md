# Chikitsa ERP website: build plan

Source documents: `CHIKITSA-WEBSITE-BUILD-SPEC.md` (the spec, which wins when the two disagree) and `prototype.dc.html` (reference for look and copy only).

## Status

| Phase | State |
|---|---|
| 1. Foundation | **Done (2026-11-27).** Lighthouse mobile, devtools throttling: Perf 97–98, A11y 100, BP 100, SEO 100; LCP 1.9 s, CLS 0; JS 147 kB. Simulated throttling on localhost reads 83–95 (see below). |
| 2. Home page | **Done (2026-11-28). Live at https://chikitsaerpproject.vercel.app.** All 17 sections from spec §6, every interaction working. **Google PageSpeed Insights (mobile, live): Performance 99, A11y 100, BP 100, SEO 100; LCP 1.1 s, FCP 1.1 s, TBT 60 ms, CLS 0.** That meets every §1 target. JS 163 kB (budget 180), HTML 48 kB gzipped. Lighthouse run on this Windows machine shows a 7–8 s "Unattributable" main-thread stall that PageSpeed (on Google's servers) does not. It's an artifact of this machine's headless Chrome, not a site problem, so judge performance with PageSpeed Insights or Lighthouse CI, not local runs. |
| 3. CMS | Next |

### Decisions made during Phase 1 (they change parts of §1 below)
- **Next.js 16.4** (spec says 15+). `cacheComponents` is on, so anything time-dependent in a server component needs `"use cache"` (see `Footer` year). `middleware` is now called `proxy`.
- **Base UI instead of Radix.** Current shadcn generates Base UI components. Only the Dialog is used (mobile menu), and it is **lazy-loaded on first tap**. The generated shadcn components and `tw-animate-css` were removed as unused; `components.json` stays so `shadcn add` still works.
- **FAQ uses native `<details>`**, not a JS accordion: zero JS, accessible, answers in the HTML.
- **Reveal is CSS + one shared IntersectionObserver**, not Framer Motion. Motion is still a dependency, but **only Phase 2 islands that need it** (module filter layout animation, bar/path morphs) may import it.
- ~~CSS is inlined~~ — **reversed in Phase 2** (see "Performance work"): with the full page, inlining tripled the CSS in the HTML.
- **JetBrains Mono isn't preloaded** (small labels only).
- **The Lighthouse simulated score on localhost is unreliable**: every script loads before first paint, so simulation charges all JS to LCP. The real gate is Lighthouse CI against the Vercel preview (Phase 6).
- **The `cn` npm package that shadcn added was replaced** with the local `clsx` + `tailwind-merge` helper (unvetted dependency).
- **The pnpm shim was installed into the user npm prefix**, because `corepack enable` needs admin rights to write to Program Files.

### Decisions made during Phase 2
- **Seed copy vs mock data.** Section copy lives in `content/seed/homePage.json` (CMS-shaped). The data inside mock screens lives in `content/mocks/home.ts` (typed, not CMS). Headings use `*highlight*` for the gradient span and `\n` for line breaks. Money is written as tokens (`{money:48200|compact}`) and formatted on the server in the site currency (default ₹ with en-IN, so large amounts show as e.g. ₹12.8L).
- **No animation libraries on the home page.** Bar heights, the chart path morph (CSS `d` transition), stepper tracks, stock bars and the rollout line draw (a CSS scroll timeline instead of GSAP) are all CSS. GSAP was not installed; Motion is installed but currently unused.
- **The module filter is CSS-driven.** All 19 cards (and their links) are server-rendered; the client only sets `data-filter` and replays the pop-in.
- **The WebGL hero** (three.js + React Three Fiber + bloom) loads only at ≥1080px wide, with more than 4 cores, no reduced motion and no Save-Data, after the page is idle. The CSS scene is the fallback everywhere else.
- **The demo form validates in a server action** (Zod never ships to the browser). It works without JS, has a honeypot, and pushes `generate_lead`. Turnstile, rate limiting, the CRM webhook and Resend are Phase 5.
- **`/modules/[slug]` stub pages** exist so the home-page links resolve. They are `noindex` and not in the sitemap until Phase 4 writes the real content.
- **The grid background is viewport-fixed** rather than page-tall.

### Performance work (2026-11-28)
Lighthouse mobile went from **50 → 82–90**, and blocking time from ~7,600 ms → 150–360 ms.

| Change | Measured effect |
|---|---|
| `content-visibility: auto` on every `.section-pad` section | First layout 2,527 → 261 objects; blocking time 668 → 90 ms (phone emulation, 4× CPU, 3 interleaved runs each) |
| `HashScrollFix` (components/layout) | Needed because of the line above: anchor jumps start from estimated section heights. It corrects the landing spot after `scrollend` and waits for the position to hold. All 9 nav targets and deep links land exactly, on phone and desktop, from a fresh browser. |
| `inlineCss` turned **off** | HTML 495 → 284 kB (91 → 48 kB gzipped): inlining had put the 72 kB stylesheet into the HTML three times. Lighthouse 78–83 → 88–90. |
| Grid background `position: fixed` | Removes a page-tall (15–26k px) masked layer. |
| Hero blobs 0.5 → 0.32 opacity (0.2 under 920px); hero lead `#bcc8e0` | Fixes a WCAG contrast failure (lead text fell to 1.7:1 over the drifting glow). A11y back to 100. |

Tried and rejected (measured, no gain or worse): Suspense-per-section hydration (slightly worse), radial-gradient blobs instead of `blur()` (blocking time ×5), pausing animations, removing backdrop blur, a composited floor animation.

**How to measure on this machine:** use `127.0.0.1`, not `localhost` (Windows IPv6 fallback adds 0.3–1 s to TTFB at random). Lighthouse's *simulated* LCP (≈3.4 s) is a localhost artifact: with real throttling LCP = FCP, i.e. the H1 paints in the first frame. To A/B CSS, inject it into the HTML response (`page.route` → insert into `<head>`). A `<style>` appended from an init script is removed by React's hydration of `<html>`, which silently invalidated earlier tests.

**Left to reach ≥ 90 consistently:** the two remaining long tasks are React hydration (~150 ms at 4× CPU) and, in about half of runs, a relayout when the web fonts swap (~275 ms). Next candidates: `font-display: optional` or one fewer preloaded font to remove the swap relayout, and trimming client-component boundaries in the role dashboard. Confirm with Lighthouse CI against a Vercel preview (stable network, no localhost artifacts) before going further.

- **Draft FAQ copy** is in `content/seed/faqs.json` (`"draft": true`) and waiting for product-owner review.

## 0. Before writing code

| Item | Decision / action |
|---|---|
| Project location | The folder is inside **OneDrive**. Syncing `node_modules` and `.next` there is slow and causes file-lock errors on Windows. Recommended: move the project to something like `C:\dev\chikitsa-web`, or mark `node_modules` / `.next` as "Free up space" (excluded) in OneDrive. |
| Package manager | pnpm, via `corepack enable` (Node 24.13 is already installed; pnpm is not). |
| Git | `git init`, with `main` as the default branch. Add a GitHub remote later for Vercel previews and CI. |
| Prototype | Move it to `reference/prototype.dc.html`, as spec §3 says. |
| External accounts | Sanity, Vercel, Resend, Turnstile, Upstash and GTM are **not needed until Phase 3 or 5**. Phases 1–2 run entirely on local seed JSON. |

## 1. Architecture decisions

1. **Content layer first, CMS second.** Every section reads from `lib/content/*` functions (`getHomePage()`, `getModules()`, `getRoles()`…). In Phases 1–2 these return the `content/seed/*.json` files. In Phase 3 they switch to Sanity GROQ queries with the same return types. The UI doesn't change when the CMS goes live.
2. **Server by default.** Sections are React Server Components. Only the interactive pieces are client islands: module filter, role tabs, both steppers, invoice slider, analytics tabs, mobile menu, demo form and hero tilt. Each island renders its default state on the server, which keeps the content crawlable (spec §8.1).
3. **Mostly CSS motion, to stay under the 180 kB JS budget.**
   - Loops (marquee, alert feed, audit log, orb, rings, conic borders, gradient text) are CSS keyframes, paused off-screen with an IntersectionObserver hook that toggles `data-paused`.
   - Reveals use a single `<Reveal>` component. Framer Motion `whileInView` is the spec default. Native CSS scroll-driven reveals from the prototype can be added where the browser supports them.
   - Framer Motion is used for layout filtering, bar and path morphs, and the role-switch crossfade. Use `LazyMotion` + `m` to keep the bundle small.
   - GSAP + ScrollTrigger is used **only** for the rollout line draw, and only on that section (dynamic import).
4. **3D is optional.** Build the CSS-3D hero first (the prototype's version). Then `Orb3D` (R3F + drei + bloom) loads with `next/dynamic({ssr:false})`, only when the hero is in view, WebGL is available, there is no reduced motion, `hardwareConcurrency > 4` and Save-Data is off. The H1 stays the LCP element.
5. **One currency helper.** `formatMoney(n)` reads `siteSettings.currency` and `siteSettings.locale` (default INR / `en-IN`). The prototype's hard-coded `$` amounts become numbers in the seed data.
6. **Icons.** The prototype's hand-written SVG paths are replaced with the lucide icons named in spec §6.3, looked up from a string-to-component map so the CMS can store the icon name.

## 2. Where the prototype and the spec differ (follow the spec)

| Area | Prototype | Build it as |
|---|---|---|
| Role tabs | `aria-pressed` buttons | ARIA `tablist` / `tab` / `tabpanel` with arrow keys |
| Currency | `$` hard-coded | `formatMoney()`, ₹ by default |
| Demo form | name, email, org size; no phone; no submission | + optional phone (E.164), hidden UTM/path/referrer fields, honeypot, Turnstile, rate limit, Zod server action, inline success message, `generate_lead` event |
| "Sign in" | links to `#demo` | `NEXT_PUBLIC_APP_SIGNIN_URL` |
| Mobile menu | inline toggle | full-width panel, focus trap, closes on Esc, `aria-expanded` |
| Footer | links only | + NAP block, socials, legal links, current year |
| FAQ (§6.17) | missing | Accordion + `FAQPage` JSON-LD. **Copy needs writing** (see §5). |
| Analytics chart | CSS `d:` transition | `motion.path`. All series have 12 points, so paths stay the same length and no `flubber` is needed. |
| GlowCard | React handler per move | ref + rAF-throttled CSS variables, off on touch and reduced motion |
| Module cards | `<article>` without links | `<Link>` to `/modules/[slug]` |

## 3. Phases

Each phase ends with the acceptance check from spec §14.

### Phase 1: Foundation
1. Scaffold: `pnpm create next-app` (TS strict, App Router, Tailwind v4, ESLint), Prettier, shadcn init (Dialog, Tabs, Accordion, Select only).
2. Design tokens from spec §4.1 in `app/globals.css` (`@theme`), plus the type scale and the utility classes `.glass`, `.grad`, `.eyebrow`, `.h1`, `.h2`, `.lead`, `.tag-*`, `.chip`.
3. Fonts via `next/font/google`: Space Grotesk, Inter, JetBrains Mono.
4. `components/fx`: `GridBackground`, `Aurora`, `Reveal`, `GlowCard`, `Marquee`, `usePauseOffscreen`, `useReducedMotion`.
5. `components/layout`: `Logo` (SVG, plus `/public/logo.svg`, favicons and a 512 px PNG), `Header`, `MobileMenu`, `Footer`, `ScrollProgress`, skip link.
6. `components/ui`: `Button` (primary/ghost), `Tag`, `Chip`, `GlassCard`.
7. SEO: `lib/seo.ts` with `buildMetadata()`, `lib/schema.ts` (schema-dts `Organization` + `WebSite`), `sitemap.ts`, `robots.ts`, `manifest.ts`, GSC verification meta.
8. GTM through `@next/third-parties` behind a Consent Mode v2 banner.

✅ Empty home with header and footer scores 95+ in every Lighthouse category; mobile menu is accessible.

### Phase 2: Home page (seed data)
Seed files first: `content/seed/{siteSettings,homePage,modules,roles,faqs,pricingTiers}.json`, holding all the copy from spec §6. Then build the sections in this order:

| # | Component | Client island |
|---|---|---|
| 6.1 | `Hero` + `HeroSceneCSS` → later `Orb3D` | tilt, lazy 3D |
| 6.2 | `TechMarquee` | – |
| 6.3 | `ModuleGrid` | category filter |
| 6.4 | `RoleDashboards` + `mock-ui/DashboardWindow`, `KpiCard`, `BarChart` | role tablist |
| 6.5 | `AISection` + `NeuralNet` SVG + `AlertFeed` | – |
| 6.6 | `PatientSection` + `PatientCard`, `PhoneMock` | – |
| 6.7 | `DoctorSection` + `ConsultMock` | – |
| 6.8 | `AppointmentsSection` + `Stepper`, `WeekCalendar` | stepper |
| 6.9 | `BillingSection` + `InvoiceMock` | payment toggle + slider |
| 6.10 | `PharmacySection` + `RxBuilder`, `StockLevels` | – |
| 6.11 | `LabSection` + `LabPipeline`, `ResultsTable` | stepper (reuses `Stepper`) |
| 6.12 | `AnalyticsSection` + `AreaChart` | report tabs |
| 6.13 | `SecuritySection` + `AuditStream` | – |
| 6.14 | `RolloutTimeline` | GSAP line draw |
| 6.15 | `Plans` | – |
| 6.16 | `DemoCTA` + `DemoForm` (validation only; the server action is a stub) | form |
| 6.17 | `FAQ` | accordion |

Then: R3F `Orb3D` with capability detection, a reduced-motion pass, a responsive pass at 1440 / 1024 / 768 / 390, and `aria-label` summaries on every mock.

✅ Matches the prototype at the three widths; every interaction works; LCP < 2.0 s and CLS < 0.05 on mobile.

### Phase 3: CMS (Sanity)
Schemas from spec §9; Studio at `/studio` with the desk structure; `pnpm seed` imports the seed JSON; the content layer switches to GROQ with `next: { tags }`; `/api/revalidate` webhook; draft mode / Presentation tool; required alt text; title and description length warnings.
✅ A heading edited in Studio shows on the live page within 60 s.

### Phase 4: Content pages
`/modules` + 19 `/modules/[slug]` pages (each with a target keyword), `/solutions/[slug]`, `/pricing`, `/security`, `/contact` (NAP, click-to-load map facade, `LocalBusiness`), `/demo`, `/about`, `/faq`, `/legal/[slug]`, styled 404/500. Shared `Breadcrumbs` + `BreadcrumbList` and a closing `DemoCTA` band on every page.
✅ Every page has a unique title and description, a canonical URL, breadcrumbs and valid JSON-LD, and appears in the sitemap.

### Phase 5: Growth
Blog (list, post, categories, authors, table of contents, related posts, `BlogPosting`), case studies (hidden until real entries exist), `/compare/[slug]`, dynamic OG images, a CMS-driven redirects middleware, all GA4 events from §8.11, and the real demo pipeline (Zod → CRM webhook + Resend, with Turnstile and Upstash rate limiting).
✅ A test lead reaches the CRM and the inbox; `generate_lead` shows in GA4 DebugView.

### Phase 6: Hardening and launch
GitHub Actions: lint, typecheck, build, Playwright e2e + visual snapshots, axe, Lighthouse CI budgets, JSON-LD unit tests. Security headers (CSP, HSTS…). README with setup, an editing guide, and a GSC + GBP launch checklist. Vercel production deploy on the custom domain.
✅ All CI gates pass on `main`; the site is live on HTTPS.

## 4. Inputs needed from the product owner, and when

| Needed by | Item |
|---|---|
| Phase 2 | FAQ questions and answers (5–6). Placeholders can be drafted for review. |
| Phase 3 | Sanity project (ID, dataset, read token, webhook secret) |
| Phase 4 | Real NAP exactly as on Google Business Profile, opening hours, geo, GBP URL; module-page copy (I can draft it from the product spec for review); legal text |
| Phase 5 | GTM ID, Resend key + sales inbox, CRM webhook URL, Turnstile keys, Upstash Redis |
| Phase 6 | Production domain (default `chikitsaerp.com`), Vercel team, GitHub repo |

## 5. Content and compliance guardrails (spec §15)
- All mock numbers are labelled **Sample data**. No invented customers, logos, testimonials or statistics.
- "HIPAA-grade" / "built to support HIPAA and DPDP Act requirements". Never "certified".
- Keep the **Roadmap** badge on drug-interaction checks, e-prescriptions, push/WhatsApp, purchase orders and scheduled reports.
- Product facts are fixed: 19 modules, 8 roles, Laravel 12 + React 18, AES-256 at rest, TOTP 2FA for admins, immutable audit, REST API v1, soft-delete only.
