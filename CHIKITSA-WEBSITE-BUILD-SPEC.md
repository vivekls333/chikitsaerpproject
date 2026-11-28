# Chikitsa ERP — Marketing Website Build Spec

> **For Claude Code.** This is the complete brief for building the production marketing website for **Chikitsa ERP**, an enterprise Hospital Management System (HMS). Read the whole file before writing code. Build in the phases listed in §14 and check each phase against its acceptance criteria before moving on.
>
> A design prototype exists (`reference/prototype.dc.html`, if provided alongside this file). It is a single-file HTML/CSS mock in a proprietary canvas format: use it **only** as a visual and copy reference. Do not copy its template syntax (`{{ }}`, `<sc-for>`, `<sc-if>`, `<x-dc>`). Rebuild everything as idiomatic Next.js + React components.

---

## 1. Goals

1. **Rank on Google.** Fast, crawlable, structured-data-rich pages built for B2B healthcare search intent.
2. **Look like the next generation of HMS.** A futuristic, premium, high-tech look: dark theme, glassmorphism, glows, moving gradients, 3D elements, scroll-based animation and micro-interactions.
3. **Easy for marketers to edit.** All copy, SEO fields, blog posts, case studies and module pages editable in a CMS without developers.
4. **Convert visitors.** Every page drives to "Book a demo"; demo form submissions are tracked as conversions.
5. **Fully responsive.** Desktop, tablet and mobile, with motion that degrades gracefully.

### Non-negotiable quality bars
| Metric | Target |
|---|---|
| Lighthouse Performance (mobile) | ≥ 90 on home, ≥ 95 on content pages |
| Lighthouse SEO / Accessibility / Best Practices | 100 / ≥ 95 / 100 |
| LCP | < 2.0 s (mobile, 4G) |
| INP | < 200 ms |
| CLS | < 0.05 |
| First-load JS (home) | < 180 kB gzipped, excluding lazily loaded 3D chunk |
| Accessibility | WCAG 2.1 AA |

---

## 2. Tech stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | **Next.js 15+ (App Router)**, React 19, TypeScript (strict) | Static generation (SSG) + ISR for CMS content |
| Styling | **Tailwind CSS v4** | Design tokens as CSS variables (see §4) |
| UI primitives | shadcn/ui (Radix) | Only where needed: Dialog, Tabs, Accordion, Select |
| Icons | lucide-react | Stroke icons only; never emoji |
| Animation | **Framer Motion** (`motion`) for component/micro animation; **GSAP + ScrollTrigger** for scroll-scrubbed sequences; native CSS scroll-driven animations where supported | Respect `prefers-reduced-motion` everywhere |
| 3D | **React Three Fiber** + drei, **lazy-loaded** (`next/dynamic`, `ssr:false`) and only mounted when in viewport | CSS-3D fallback for low-power / reduced-motion |
| Smooth scroll | Lenis (optional; disable on reduced motion and touch) | |
| CMS | **Sanity v3** (embedded Studio at `/studio`) | Alternative if self-hosting required: Payload 3 |
| Forms | React Hook Form + Zod; server action → CRM/email | |
| Email/CRM | Resend for notification email; webhook to CRM (HubSpot/Zoho — env-configurable) | |
| Analytics | GA4 via Google Tag Manager (`@next/third-parties`) | Consent-aware |
| SEO utils | Next Metadata API, `next-sitemap` or native `sitemap.ts`/`robots.ts`, `schema-dts` for typed JSON-LD | |
| Images | `next/image`, AVIF/WebP, Sanity image pipeline | |
| Fonts | `next/font/google`: Space Grotesk (display), Inter (body), JetBrains Mono (labels/codes) | `display: swap`, subset `latin` (+ `devanagari` if Hindi enabled) |
| i18n (phase 2) | `next-intl`, locales `en-IN` (default), `hi-IN` | hreflang required when enabled |
| Hosting | **Vercel** | Preview deployments per PR |
| Quality | ESLint, Prettier, Playwright (e2e + visual), Lighthouse CI in GitHub Actions | |

---

## 3. Project structure

```
chikitsa-web/
├─ app/
│  ├─ (site)/
│  │  ├─ layout.tsx              # header, footer, fonts, GTM, Org JSON-LD
│  │  ├─ page.tsx                # Home
│  │  ├─ modules/
│  │  │  ├─ page.tsx             # all modules index
│  │  │  └─ [slug]/page.tsx      # one page per module (CMS)
│  │  ├─ solutions/[slug]/page.tsx  # by role / org type: doctors, clinics, hospital-networks…
│  │  ├─ pricing/page.tsx
│  │  ├─ security/page.tsx
│  │  ├─ case-studies/page.tsx
│  │  ├─ case-studies/[slug]/page.tsx
│  │  ├─ blog/page.tsx
│  │  ├─ blog/[slug]/page.tsx
│  │  ├─ compare/[slug]/page.tsx # "Chikitsa ERP vs X"
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx        # NAP, map, matches Google Business Profile
│  │  ├─ demo/page.tsx           # Book a demo (primary conversion)
│  │  ├─ faq/page.tsx
│  │  ├─ legal/[slug]/page.tsx   # privacy, terms, cookie policy
│  │  └─ not-found.tsx
│  ├─ studio/[[...tool]]/page.tsx  # Sanity Studio
│  ├─ api/revalidate/route.ts    # Sanity webhook → revalidateTag
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ opengraph-image.tsx        # dynamic OG images
│  └─ manifest.ts
├─ components/
│  ├─ layout/        # Header, MobileMenu, Footer, ScrollProgress
│  ├─ sections/      # Hero, ModuleGrid, RoleDashboards, AISection, PatientSection, …
│  ├─ mock-ui/       # glass "app" mockups: DashboardWindow, KpiCard, BarChart, Stepper, Calendar…
│  ├─ fx/            # Aurora, GridBackground, GlowCard (spotlight+tilt), Reveal, Marquee, Orb3D
│  ├─ seo/           # JsonLd, Breadcrumbs
│  └─ ui/            # shadcn
├─ lib/
│  ├─ sanity/        # client, queries (GROQ), image builder, types
│  ├─ seo.ts         # buildMetadata(), canonical helpers
│  ├─ schema.ts      # JSON-LD builders
│  └─ motion.ts      # shared variants, useReducedMotion wrappers
├─ sanity/schemas/   # document + object schemas (§9)
├─ content/seed/     # seed JSON for first import (all copy in §7)
├─ public/
├─ tests/            # Playwright
└─ reference/prototype.dc.html  # design reference only
```

---

## 4. Design system

### 4.1 Colour tokens (dark theme only for marketing site)
```css
:root {
  --bg:        #04060c;   /* page ground */
  --surface:   rgba(255,255,255,.035);
  --line:      rgba(148,180,255,.13);
  --text:      #e8eefc;
  --muted:     #9aabcb;   /* ≥ 7:1 on --bg */
  --dim:       #7d8db0;   /* ≥ 4.5:1 on --bg — smallest text allowed */
  --accent:    #3b82f6;   /* Medical Blue (from product spec) */
  --accent-2:  #2dd4bf;   /* Calming Teal (from product spec) */
  --violet:    #c4b5fd;   /* tertiary glow only */
  --ok:        #86efac;  --ok-bg:   rgba(74,222,128,.13);
  --warn:      #fcd34d;  --warn-bg: rgba(251,191,36,.14);
  --alert:     #fca5a5;  --alert-bg:rgba(248,113,113,.15);
}
```
Glows use `color-mix(in oklab, var(--accent) 40%, transparent)`.

### 4.2 Typography
| Role | Font | Size (clamp) | Weight / tracking |
|---|---|---|---|
| H1 | Space Grotesk | `clamp(44px, 6.6vw, 92px)`, lh .98 | 600 / -0.045em |
| H2 | Space Grotesk | `clamp(34px, 4.6vw, 60px)`, lh 1.04 | 600 / -0.035em |
| H3 | Space Grotesk | 18–20px | 600 |
| Body / lead | Inter | 15px / `clamp(16px,1.5vw,18.5px)` | 400 |
| Eyebrow / labels | JetBrains Mono | 10.5–12.5px, uppercase | 0.12–0.14em |

### 4.3 Surfaces & effects
- **Glass card**: `linear-gradient(160deg, rgba(255,255,255,.075), rgba(255,255,255,.02))`, 1px `--line` border, `backdrop-filter: blur(16px) saturate(1.3)`, radius 20–26px, deep drop shadow + 1px top inner highlight.
- **GlowCard (micro-interaction)**: cursor-following radial spotlight (CSS vars `--x/--y` set on `pointermove`, throttled with rAF) + subtle 3D tilt (max ±4° X, ±5° Y); border brightens to accent on hover. Disabled on touch and reduced motion.
- **Gradient text**: animated `background-position` sweep across white → teal → blue → violet, 9s loop.
- **Primary button**: teal→blue gradient pill, dark text, glow shadow; hover lifts 2px, arrow icon nudges 3px right.
- **Ambient background**: 64px grid lines at ~5% opacity with vertical mask; 3–5 blurred aurora blobs (blue/teal/violet) drifting slowly (20s+), positioned behind key sections. Pure CSS, `pointer-events:none`, `will-change: transform`.
- **Status tags**: pill, 11px semibold, colour pairs from §4.1.
- Spacing on a 4px grid; section padding 130px desktop / 90px mobile; container max-width 1240px, gutter 28px (18px mobile).

### 4.4 Motion principles
- Easing: `cubic-bezier(.2,.8,.2,1)` for UI; linear for loops.
- **Reveal on scroll**: fade + 56px rise + blur(8px→0), staggered 40–60ms for grids. Variants: from-left, from-right, and "zoom-tilt" (rotateX 28° → 0, scale .86 → 1) for big mockups.
- **Scroll progress bar**: 2px gradient bar fixed to top, scaled by scroll position.
- Hero 3D scene recedes (translateY + scale .82 + fade) over the first ~900px of scroll.
- All loops pause when off-screen (IntersectionObserver) and when the tab is hidden.
- **`prefers-reduced-motion: reduce`** → no loops, no parallax, no tilt, no smooth scroll; reveals become instant opacity changes.

---

## 5. Global layout

**Header** (sticky, blurred glass, 68px): logo · nav (Platform, Live demo, Intelligence, Clinical, Finance, Security — on Home these anchor-scroll; elsewhere link to pages) · "Sign in" (link to app URL from env) · **Book a demo** button.
Below 920px: burger button (44×44, `aria-expanded`) opens a full-width menu panel; Esc closes; focus trapped.

**Logo**: conic-gradient rounded square (teal→blue→violet), slowly rotating, containing a dark inner square with a white medical "+"; wordmark **Chikitsa** (white, bold) + **ERP** (muted, medium). Build as an inline SVG component; also export `/public/logo.svg`, favicon set and a 512px PNG for Google Business Profile and schema.

**Footer**: logo + tagline "The operating system for the modern hospital." · columns Platform / Clinical / Company · full NAP block (company name, address, phone, email — from CMS `siteSettings`, must match Google Business Profile exactly) · social links · legal links · "© {year} Chikitsa ERP".

---

## 6. Home page — section by section

Order matters. Each section is its own component in `components/sections/` and pulls copy from the CMS `homePage` document (seed values below).

### 6.1 Hero
- Pill: **V2.0** badge + "Enterprise-grade · multi-hospital ready"
- H1: "The operating system for the **next-gen hospital.**" (second part = animated gradient text)
- Lead: "Chikitsa ERP unifies patients, doctors, appointments, labs, pharmacy and billing in one secure, real-time platform — from a single clinic to a multi-hospital network."
- CTAs: **Book a live demo →** (primary, `/demo`) · ▶ **Explore the dashboards** (ghost, scrolls to §6.4)
- Stat strip (4 cells, glass): **19** Integrated modules · **8** Role-based portals · **AES-256** Encryption at rest · **100%** PHI access audited
- **Right side — 3D "care core" scene** (R3F, lazy):
  - Central glowing sphere (blue/teal emissive, bloom), breathing scale pulse; expanding ping ring.
  - Three tilted orbital rings (~72° X tilt) rotating at different speeds/directions, each with a bright travelling node.
  - Four floating glass cards in front (HTML overlays via drei `<Html>` or plain absolutely-positioned DOM over a CSS 3D scene) bobbing out of phase:
    1. "Vitals · Bed 12" + **Live** pulse + animated ECG line + `HR 78  SpO₂ 98%  BP 142/91` (BP in amber)
    2. "Doctor queue" — **7 waiting** + tri-colour progress bar
    3. Flask icon — "CBC result verified" / "Released to Dr. Mehta · 2 flags"
    4. "Revenue today" — **$48,210** + green sparkline (hidden < 640px)
  - Scene tilts toward the pointer (±12° Y, ±9° X, eased). Recedes on scroll.
  - Perspective grid "floor" scrolling beneath the hero.
  - **Fallback** (no WebGL / reduced motion / mobile low-power): CSS-3D version (rings as bordered circles with `rotateX`, gradient orb) — must look intentional, not broken.
  - LCP element must be the H1 text, **not** the 3D canvas.

### 6.2 Tech marquee
Infinite horizontal marquee (pauses on hover, edge-faded mask): Laravel 12 · React 18 · Inertia.js · MySQL 8 · Redis · Meilisearch · Tailwind CSS · REST API v1 · Sanctum · Horizon. Labelled "Built on" for screen readers.

### 6.3 Platform — module grid (`#platform`)
- Eyebrow "The platform" · H2 "Nineteen modules. One living system." · Lead "Every department runs on the same real-time core — so a check-in at the front desk, a lab release and an invoice all update the same patient record, instantly."
- Filter tabs (toggle buttons, `aria-pressed`): All · Clinical · Operations · Finance · Platform. Filtering animates with Framer Motion `layout` + staggered pop-in.
- 4-col grid (3 → 2 → 1 responsive) of GlowCards: icon tile, index number (01–19), name, one-line description. Each card links to `/modules/[slug]`.

| # | Module | Category | Description | lucide icon |
|---|---|---|---|---|
| 01 | Hospital Management | platform | Multi-hospital setup, departments, wards and per-hospital branding. | Building2 |
| 02 | User & Access | platform | Two-factor sign-in, roles, permissions and session tracking. | ShieldCheck |
| 03 | Patient Management | clinical | Unique MRNs, demographics, insurance, documents and history. | User |
| 04 | Doctor Management | clinical | Qualifications, specializations, schedules, fees and leave. | Stethoscope |
| 05 | Staff Management | operations | Nurses, front desk, accountants and lab techs, with shifts. | Users |
| 06 | Appointments | operations | Auto-generated slots, online booking, queues and telemedicine. | CalendarDays |
| 07 | Visits & Consultation | clinical | Visits opened at check-in, summaries and follow-ups. | LogIn |
| 08 | Medical Records | clinical | Full EHR with ICD-10 coding and versioned amendments. | FileText |
| 09 | Vitals | clinical | BP, pulse, SpO₂, glucose, BMI auto-calc and trend charts. | Activity |
| 10 | Clinical Notes | clinical | Progress, nursing, procedure and discharge notes. | PenLine |
| 11 | Prescriptions | clinical | Medication search, dosage, timing, refills and PDF. | Pill |
| 12 | Laboratory | clinical | Orders, sample tracking, verification and result PDFs. | FlaskConical |
| 13 | Billing & Invoicing | finance | Taxes, discounts, partial payments, receipts and refunds. | Receipt |
| 14 | Insurance Claims | finance | Submission, status tracking, approvals and appeals. | Briefcase |
| 15 | Inventory | operations | Batch and expiry tracking with reorder and low-stock alerts. | Package |
| 16 | Notifications | platform | Email, SMS and in-app messages, queued and preference-aware. | Bell |
| 17 | Audit Logging | platform | An immutable trail of every view, change and export. | ListChecks |
| 18 | Reports & Analytics | finance | Clinical, financial, operational and inventory reports. | BarChart3 |
| 19 | Settings | platform | Slots, tax rates, templates, security policy and integrations. | SlidersHorizontal |

### 6.4 Interactive role dashboards (`#dashboards`)
- Eyebrow "Interactive preview" · H2 "A cockpit for every role." · Lead "Eight portals, each showing exactly what that person needs — and nothing they shouldn't. Pick a role to see its dashboard."
- Role tabs (8, centred, wrap): Super Admin · Hospital Admin · **Doctor (default)** · Nurse · Reception · Accountant · Lab Tech · Patient. Use a proper ARIA tablist with arrow-key navigation.
- A glass **browser window** mock (zoom-tilt reveal): traffic-light dots · lock + URL `app.chikitsaerp.com/{slug}` · "Sample data" label.
  - Left sidebar (hidden < 920px): role name label + nav items (first highlighted).
  - Main: greeting + scope line + primary action pill · 4 KPI cards (stagger in on role change) · panel A: 7-bar chart (bar heights **animate** between roles, 700ms) · panel B: live list of 4 rows (avatar initials, title, subtitle, status tag) · permission chips: green ✓ "can" and red ✕ "cannot".
- Role switch transitions: crossfade + 8px slide on text, bars morph, list items re-stagger. Keep DOM stable (no layout jump; reserve heights).
- **Data** — store in `content/seed/roles.json` and the CMS (`roleDashboard` docs). Values are illustrative and the window must say "Sample data".

| Role | slug | Greeting / scope / action | KPIs (label · value · note) | Bar chart (title; labels; values %) | List title & rows (initials · title · subtitle · tag[tone]) | Can / Cannot |
|---|---|---|---|---|---|---|
| Super Admin | network | Network overview · All hospitals · Add hospital | Hospitals 12 (+1 this quarter) · Active users 3,480 (+6.2%) · System uptime 99.98% (30 days) · Audit events 18.2k (today) | Revenue by hospital; H1–H7; 72,58,90,64,46,80,68 | Recent audit entries: DM dr.mehta viewed MR-20931 · Cardiology · 09:41 · View[info] / HA Role changed: Nurse → Senior Nurse · St. Aurel · 09:30 · RBAC[warn] / ! 3 failed sign-ins · 10.4.2.18 · Account locked · 09:12 · Blocked[alert] / AC Q3 claims report exported · Finance · 08:55 · Export[ok] | Can: Manage all hospitals, System-wide audit, Roles & permissions |
| Hospital Admin | admin | St. Aurel General · Single hospital · Add staff | Appointments 214 (+12 vs avg) · Staff on shift 86 (of 112) · Bed occupancy 78% (+3 pts) · Revenue today $48.2k (+8.1%) | Department utilization; Card, Ortho, Peds, ER, Derm, Neuro, ENT; 88,74,62,95,55,70,48 | Department stats: ER Emergency · 31 waiting · 6 doctors · High load[alert] / CA Cardiology · 42 visits today · On track[ok] / PE Pediatrics · 2 doctors on leave · Short[warn] / OR Orthopedics · 18 visits · 3 surgeries · On track[ok] | Can: Manage doctors & staff, Slot configuration, Hospital reports · Cannot: Edit medical records, Process payments |
| Doctor | doctor | Good morning, Dr. Mehta · Assigned patients · Start next consult | In queue 7 (next in 4 min) · Pending consults 3 (2 follow-ups) · Labs to review 5 (2 flagged) · Follow-ups due 4 (this week) | Consultations; Mon–Sun; 62,78,70,84,66,40,22 | Today's queue: TR Tomás Rivera · 10:00 · Follow-up · In progress[info] / GO Grace Okafor · 10:15 · New patient · Checked in[ok] / ML Ming Li · 10:30 · Lab review · Confirmed[ok] / SN Sara Novak · 10:45 · Video · Telemed[warn] | Can: Write prescriptions, Order lab tests, Edit medical records · Cannot: Other doctors' patients, Inventory |
| Nurse | nurse | Ward 3 · Morning shift · Today's assigned patients · Quick vitals entry | Patients today 18 (Ward 3) · Pending vitals 6 (due by 11:00) · Notes today 11 (+3 last hour) · Alerts 2 (abnormal BP) | Vitals recorded; 7a,9a,11a,1p,3p,5p,7p; 40,66,92,70,58,36,20 | Pending vitals: EM Elena Marsh · Bed 12 · Last BP 142/91 · Abnormal[alert] / AS Aarav Shah · Bed 4 · Due 10:30 · Due[warn] / KB Kofi Boateng · Bed 7 · Due 10:45 · Due[warn] / LP Lucía Peña · Bed 9 · Recorded 09:50 · Done[ok] | Can: Record vitals, Nursing notes, Upload documents · Cannot: Write prescriptions, Billing |
| Reception | front-desk | Front desk · Front-desk operations · Register patient | Appointments 96 (today) · Checked in 41 (43%) · In queue 12 (avg wait 14 min) · Walk-ins 9 (+2 vs avg) | Check-ins by hour; 8a,9a,10a,11a,12p,2p,4p; 30,72,88,64,50,76,34 | Patient queue: 01 Grace Okafor · Dr. Mehta · Cardiology · Next[info] / 02 Ming Li · Dr. Mehta · Cardiology · Waiting[warn] / 03 Owen Price · Dr. Iyer · Orthopedics · Waiting[warn] / 04 Hana Sato · Dr. Cole · Pediatrics · Checked in[ok] | Can: Book & reschedule, Check-in patients, Basic invoices · Cannot: Medical records, Process payments |
| Accountant | finance | Finance overview · Financial operations · New invoice | Revenue MTD $1.28M (+9.4%) · Pending invoices 142 ($186k) · Collected today $38.9k (61 payments) · Claims in review 57 (12 near SLA) | Collections; Mon–Sun; 55,68,61,79,92,48,30 | Insurance claims: CL CLM-7781 · Northstar Health · $2,140.00 · Approved[ok] / CL CLM-7779 · Meridian Care · $880.00 · In review[warn] / CL CLM-7772 · Northstar Health · $4,310.00 · Appealed[info] / CL CLM-7768 · Atlas Mutual · $615.00 · Rejected[alert] | Can: Process payments & refunds, Insurance claims, Financial reports · Cannot: Medical records, Lab results |
| Lab Tech | lab | Central laboratory · Laboratory operations · Enter results | To collect 14 (4 urgent) · In progress 22 (avg 38 min) · To verify 9 (oldest 25 min) · Completed 61 (today) | Daily workload; Mon–Sun; 48,70,86,78,64,42,26 | Pending verification: CB CBC · Elena Marsh · 2 values flagged · Flagged[alert] / LP Lipid panel · Aarav Shah · Entered 09:40 · Verify[warn] / TH Thyroid panel · Ming Li · Entered 09:22 · Verify[warn] / HB HbA1c · Owen Price · Released 09:05 · Released[ok] | Can: Mark samples collected, Enter results, Test catalog · Cannot: Medical records, Billing |
| Patient | portal | Hi Elena · Own data only · Quick book | Next visit Tue 10:30 (Dr. Mehta) · Prescriptions 2 (active) · Lab results 1 new (released today) · Outstanding $120 (due Dec 5) | Steps synced; Mon–Sun; 60,72,54,88,70,92,66 | Recent activity: LB Lipid panel released · Today · 1 value flagged · New[info] / RX Atorvastatin 20 mg · 30 days · after dinner · Active[ok] / AP Cardiology follow-up · Tue · 10:30 · Confirmed[ok] / IN INV-0472 · $120.00 remaining · Due[warn] | Can: Book appointments, Download reports, Pay online · Cannot: Other patients' data, Edit records |

Sidebar navs: Super Admin [Network, Hospitals, Users, Audit logs, Settings] · Hospital Admin [Dashboard, Staff, Departments, Settings, Reports] · Doctor [Dashboard, Appointments, Consultations, Prescriptions, Lab orders, Schedule] · Nurse [Dashboard, Today's patients, Vitals entry, Nursing notes] · Reception [Dashboard, Registration, Booking, Calendar, Queue, Check-in] · Accountant [Dashboard, Invoices, Payments, Insurance claims, Reports] · Lab Tech [Dashboard, Lab orders, Sample collection, Result entry, Test catalog] · Patient [Home, Book appointment, My appointments, Records, Prescriptions, Lab results, Bills].

> **Currency**: the prototype uses `$`. Make currency a `siteSettings` field (default `₹`, `en-IN` formatting) and format all mock amounts through one helper.

### 6.5 Clinical intelligence (`#ai`)
Large glass panel with an **animated conic-gradient border** (rotating `@property --angle`).
- Eyebrow "Clinical intelligence" · H2 "Care that **sees ahead.**" · Lead "Chikitsa ERP watches every vital, result and schedule in real time — surfacing what needs attention before anyone has to go looking for it."
- 2×2 GlowCards:
  1. **Abnormal vital alerts** — BP, SpO₂, glucose and pain scores checked against thresholds the moment they're recorded.
  2. **Lab result flagging** — Out-of-range values flagged against reference ranges and pushed to the ordering doctor.
  3. **Automated slot generation** — Bookable slots built from each doctor's schedule, leave and consultation length.
  4. **Drug-interaction checks** `ROADMAP` badge — Warnings inside the prescription builder as medicines are added.
- Right: animated SVG neural network (inputs VITALS / LABS / SCHEDULE → hidden nodes → ALERT node), dashed lines flowing, nodes pulsing. Below it an **auto-scrolling alert feed** (vertical loop, masked edges): `Alert` BP 168/102 · Bed 12 · Dr. Mehta notified 09:41 / `Lab` WBC 12.8 above range · LAB-55120 09:38 / `Queue` Cardiology wait above 20 min · 2 slots opened 09:30 / `Stock` Amoxicillin 500 mg below reorder level 09:22 / `Vitals` SpO₂ back in range · Bed 4 09:15 / `Expiry` Insulin glargine batch B-2291 expires in 14 days 09:02 / `Lab` HbA1c verified and released 08:55.
- ⚠️ **Honesty rule**: do not claim AI capabilities the product doesn't have. Keep the "Roadmap" badge on anything not shipped. Marketing can add real AI features via CMS later.

### 6.6 Patient management (`#patients`) — text left, mock right
- Eyebrow "Patient management" · H2 "One record. A whole lifetime of care." · Lead "Register once with a unique MRN and every visit, vital, prescription, result and invoice lands on a single, encrypted timeline."
- Checklist: **Instant search** by name, MRN, phone or email. / **Complete profile** — demographics, emergency contacts, insurance and documents. / **Never lost** — patient data is soft-deleted only, and every access is logged. / **Patient portal** — self-registration, booking, results and online payment.
- Mock: patient card "Elena Marsh", `MRN-2026-004817 · 42 F · O+`, tag Insured; fields Allergy *Penicillin* (red), BMI 23.4, Last BP 128/84; "Care timeline" (glowing dots): Lab released · Lipid panel, 1 flag · Today 09:12 / Consultation · Dr. Mehta, Cardiology · Nov 18 / Prescription · Atorvastatin 20 mg, 30 days · Nov 18 / Invoice paid · UPI · Nov 18; chips "Encrypted at rest", "Access audited".
- Overlapping **phone mockup** (patient portal), slightly rotated, bobbing: "Good morning, Elena" · gradient card Next visit Tue · 10:30, Dr. Mehta · Room 4B · Lab results **1 new** · Outstanding $120.00 · **Quick book** button. On mobile the phone sits below the card, unrotated.

### 6.7 Doctor portal (`#doctors`) — mock left, text right
- Eyebrow "Doctor portal" · H2 "Less clicking. More doctoring." · Lead "Queue, chart, prescribe and order from one consultation view. Records are versioned, never overwritten — every amendment keeps its history."
- Checklist: **Structured EHR** — complaint, HPI, history, examination, assessment and ICD-10 coding. / **Your schedule, your rules** — availability, leave, fees and multiple specializations. / **Assigned patients only** — scoped access with full audit on every view.
- Mock: queue column (Tomás Rivera 10:00 In progress — highlighted; Grace Okafor 10:15 Checked in; Ming Li 10:30 Confirmed; Sara Novak 10:45 Telemedicine) + consultation draft (tag Unsigned): Chief complaint "Sore throat, low-grade fever for 3 days" · Assessment & plan "Viral pharyngitis likely. Fluids, rest, symptomatic care; review in 5 days." · ICD chip `J06.9` Acute upper respiratory infection · chips + Prescription, + Lab order, ✓ Complete visit.

### 6.8 Appointments & queues (`#appointments`)
- Eyebrow "Appointments & queues" · H2 "From booking to **done**, in one flow." · Lead "Walk-in, phone, online or telemedicine — every appointment follows the same tracked lifecycle, with reminders 24 hours and 1 hour before. Tap a stage to follow it."
- **Interactive stepper** (APT-88213): 5 stage buttons — Scheduled, Confirmed, Checked in (default active), In progress, Completed. Done = teal filled dot; active = blue glow + pulsing dot. Progress track animates width. "What happens now" text per stage:
  1. Slot reserved from the doctor's availability; confirmation sent by email and SMS.
  2. Patient confirmed. Reminders go out 24 hours and 1 hour before the visit.
  3. Front desk checks the patient in, a visit opens and they join the live queue.
  4. The doctor starts the consultation; nurse vitals are already on the chart.
  5. Visit summary saved, follow-up booked and the invoice generated automatically.
  
  "Advance stage →" button cycles. Chips: "↺ Rescheduled keeps history", "Cancelled needs a reason".
- **Week calendar** mock ("Dr. Mehta · Week view", "Slots auto-generated"): Mon–Fri × 8:00–15:00 grid, event blocks (gradient by type, hover scale): Mon Rivera·Follow-up 8:00, Okafor·New 9:00–11:00, Lunch 12:00 (hatched); Tue Echo clinic 8:00–10:00, Li·Labs 11:00, Novak·Video 13:00–15:00; Wed **On leave** all day (hatched); Thu Price·Review 9:00, Ward round 10:00–12:00, Sato·New 14:00; Fri Shah·Follow-up 8:00, Peña·New 10:00, Procedures 12:00–15:00.

### 6.9 Billing & insurance (`#billing`) — text left, mock right
- Eyebrow "Billing & insurance" · H2 "Revenue that reconciles itself." · Lead "Invoices build themselves from the services delivered. Taxes, discounts, partial payments, refunds and insurance claims — all in one ledger."
- Checklist: **Cash, card, UPI or bank transfer** with automatic receipts. / **Claims tracked end-to-end** — submission, approval, appeals and patient responsibility. / **Outstanding balances** followed up with automatic reminders.
- **Interactive invoice** `INV-2026-11-0472`: lines Consultation — Cardiology 300.00 · Lipid panel + CBC 180.00 · Echocardiogram 720.00 · Discount (insurance network) −60.00 (green) · Tax 100.00 · **Total 1,240.00**. Payment-method toggle (Cash / Card / **UPI** default / Bank transfer). Labelled range slider "Amount paid now" (0–1240, step 10, default 800) → live formatted amount, animated meter, "Outstanding balance" (amber), and status tag: Unpaid (red) / Partially paid (amber) / Paid in full (green).

### 6.10 Pharmacy & inventory (`#pharmacy`)
- Centred head: Eyebrow "Pharmacy & inventory" · H2 "From prescription to shelf, in sync." · Lead "Doctors prescribe with dosage, timing and duration. Stock is tracked by batch and expiry, with alerts long before anything runs out."
- Left mock "Prescription builder" RX-31007: search field "Search medication…"; items: Amoxicillin 500 mg `1-0-1` After meals 7 days "Complete the course" / Paracetamol 650 mg `1-1-1` After meals 3 days "Only if fever" / Pantoprazole 40 mg `1-0-0` Before breakfast 7 days; footer "Interaction warnings ROADMAP" + chip "Generate PDF".
- Right mock "Stock levels" ("Yellow mark = reorder level"): bars animate to width on reveal, amber reorder marker:
  Amoxicillin 500 mg 18% (reorder 25%) Batch A-1120 · exp 2027-08 [Reorder/warn] · Paracetamol 650 mg 76% (20%) Batch P-9041 · exp 2028-01 [Healthy/ok] · Insulin glargine 42% (30%) Batch B-2291 · exp in 14 days [Expiring/alert] · Surgical gloves (M) 64% (35%) Supplier: MedLine Partners [Healthy/ok] · Saline 0.9% 500 ml 9% (20%) Batch S-3307 · exp 2027-03 [Low stock/alert].

### 6.11 Laboratory (`#lab`) — mock left, text right
- Eyebrow "Laboratory" · H2 "Every sample, tracked to release." · Lead "Ordered by the doctor, collected, processed, verified, released — each step owned by the right person, and nothing reaches a patient unverified. Tap a stage."
- Checklist: **Master test catalog** with managed reference ranges. / **Two-step verification** before results are released. / **Branded PDF reports**, trending and instant notifications.
- Mock "Lab order · LAB-55120 · CBC": pipeline bar with a light particle flowing continuously; 6-stage interactive stepper (Ordered, Sample collected, Processing, **Completed** default, Verified, Released); results table — Hemoglobin 11.2 g/dL (13.0–17.0) **Low** · WBC 12.8 ×10³/µL (4.0–11.0) **High** · Platelets 245 ×10³/µL (150–400) Normal · Glucose (fasting) 96 mg/dL (70–99) Normal.

### 6.12 Reports & analytics (`#analytics`)
- Eyebrow "Reports & analytics" · H2 "Your hospital, **in real time.**" · Lead "Clinical, financial, operational and inventory reporting with date filters and one-click PDF or Excel export."
- Tabs Financial (default) / Clinical / Operational / Inventory → big metric + area/line chart (12 months, path **morphs** between tabs, glowing line, gradient fill) + "Included reports" list + chips Export PDF / Export Excel. Label "Sample data · last 12 months".
  - Financial — Monthly revenue **$1.28M** — 42,48,45,53,58,55,63,67,64,72,78,84 — Daily/weekly/monthly revenue · Payment method breakdown · Outstanding receivables · Refund summary
  - Clinical — Patient visits **4,872** — 310,335,320,360,372,390,401,385,420,438,452,470 — Patient visit summary · Diagnosis distribution · Doctor productivity · Average consultation time
  - Operational — No-show rate **5.9%** — 9.8,9.1,8.7,8.9,8.2,7.6,7.9,7.1,6.8,6.5,6.2,5.9 — Appointment statistics · No-show rates · Peak hours analysis · Department utilization
  - Inventory — Consumption index **77** — 62,58,66,71,64,69,75,73,70,78,81,77 — Stock levels · Expiring items · Consumption trends · Low-stock history
- Implement the chart as a hand-rolled SVG with Framer Motion path animation (no charting lib on the marketing site).

### 6.13 Security & compliance (`#security`)
- Eyebrow "Security & compliance" · H2 "Built for HIPAA-grade trust." · Lead "Clinical data is encrypted at rest, every access is recorded in an immutable log, and each role sees only its own slice of the hospital."
- 2×2 GlowCards (mono teal title): **AES-256** Sensitive fields encrypted at rest; HTTPS-only in production. / **2FA · TOTP** Required for admin roles, with lockout after failed attempts. / **RBAC** Policy checks per record, scoped to each hospital. / **Immutable logs** Before/after values, IP and timestamp; exportable for audits.
- Mock "Audit stream" (**Recording** pulse): auto-scrolling monospace log rows (time · action · detail):
  `09:41:07 record.view dr.mehta → MedicalRecord #20931` · `09:40:52 vital.create n.okoro → Vital #88120 (BP 168/102)` · `09:40:31 invoice.update a.khan → Invoice #472 paid: 0 → 800.00` · `09:39:58 auth.failed unknown@10.4.2.18 · attempt 3 · locked` · `09:39:12 lab.release t.ward → LabOrder #55120` · `09:38:44 role.update admin.aurel → user #311 Nurse → Senior Nurse` · `09:38:02 export.create a.khan → claims_q3.xlsx` · `09:37:30 auth.login dr.iyer · 2FA verified` · `09:36:49 record.amend dr.mehta → MedicalRecord #20877 v2 → v3`
- ⚠️ Wording: say "HIPAA-grade" / "built to support HIPAA and India's DPDP Act requirements" — **never** "HIPAA certified" (no such certification exists). Legal to confirm final wording.

### 6.14 Rollout timeline (`#rollout`)
- Eyebrow "Go-live in 16 weeks" · H2 "A rollout plan, not a leap of faith." · Lead "Six phases take you from foundation to launch, each one shipping working modules your teams can use."
- Horizontal gradient line with 6 glowing nodes (3-col then 1-col on smaller screens); line draws in on scroll (GSAP scrub):
  Weeks 1–2 **Foundation** Setup, schema, 2FA authentication, roles and theming. · Weeks 3–5 **Core modules** Patients, doctors, staff, departments, booking and queues. · Weeks 6–8 **Clinical** Visits, vitals, encrypted records, prescriptions and notes. · Weeks 9–11 **Lab & billing** Lab workflow, result PDFs, invoices, payments and claims. · Weeks 12–13 **Administration** Inventory, alerts, reports, audit viewer and settings. · Weeks 14–16 **Launch** Role dashboards, patient portal, security audit and docs.

### 6.15 Plans (`#plans`)
- Eyebrow "Scales with you" · H2 "From one clinic to a network."
- 3 tiers (middle highlighted, "Most complete" tag). Prices come from CMS; seed `[YOUR PRICE]` and render "Talk to sales" if empty.
  - **Clinic** — For single-site practices getting off paper. — Patients, appointments & queue · EHR, vitals & prescriptions · Billing & patient portal — *Talk to us*
  - **Hospital** — Every module, every role, one hospital. — All 19 modules & 8 portals · Lab, pharmacy & inventory · Insurance claims & analytics — *Book a demo*
  - **Network** — Multi-hospital groups with central control. — Super Admin across hospitals · Per-hospital branding & settings · Network-wide audit & reporting — *Contact sales*

### 6.16 Demo CTA (`#demo` section + `/demo` page)
- Glass panel with slowly rotating blurred conic glow behind.
- Eyebrow "Book a demo" · H2 "See your hospital **run on Chikitsa.**" · Lead "A 30-minute walkthrough of the modules that matter to your team."
- Form (labels visible, autocomplete attrs): Full name · Work email · Phone (optional, E.164) · Organisation size (Single clinic / One hospital / Hospital network) · Hidden: UTM params, page path, referrer. Honeypot + rate-limit (Upstash or Vercel KV) + Cloudflare Turnstile.
- Server action: validate with Zod → send to CRM webhook + Resend email to sales → return success state (inline confirmation; no page reload) → push `generate_lead` event to dataLayer.

### 6.17 FAQ (home, short) — Accordion, 5–6 items from CMS, also emitted as `FAQPage` JSON-LD.

---

## 7. Other pages

| Route | Purpose | Content source |
|---|---|---|
| `/modules` | Index of all 19 modules (same grid as §6.3) | CMS `module` |
| `/modules/[slug]` | **One SEO landing page per module** — hero, problem/solution, feature list, mock UI, workflow, related modules, FAQ, CTA. Target keyword per page (e.g. "hospital billing software", "lab management system", "pharmacy inventory software", "OPD queue management system", "EHR software for hospitals") | CMS `module` |
| `/solutions/[slug]` | By audience: clinics, multi-specialty hospitals, hospital networks, diagnostic labs; and by role: doctors, nurses, front desk, finance | CMS `solution` |
| `/pricing` | Tiers (§6.15) + comparison table + FAQ | CMS |
| `/security` | Expanded §6.13: encryption, RBAC, audit, backups, compliance statement, responsible disclosure | CMS |
| `/case-studies`, `/case-studies/[slug]` | Hospital stories with metrics (real data only) | CMS `caseStudy` |
| `/blog`, `/blog/[slug]` | Articles, author bios, categories, related posts, ToC | CMS `post`, `author`, `category` |
| `/compare/[slug]` | "Chikitsa ERP vs …" — factual comparison tables (legal review) | CMS `comparison` |
| `/about` | Story, team, office, press | CMS |
| `/contact` | NAP, embedded Google Map (lazy, click-to-load facade), hours, form | `siteSettings` |
| `/demo` | Dedicated conversion page (§6.16) with trust logos | CMS |
| `/faq`, `/legal/*` | — | CMS |

Every page ends with the Demo CTA band and has breadcrumbs (except Home).

---

## 8. SEO requirements (must-haves)

1. **Rendering**: all marketing pages SSG/ISR. No content behind client-only rendering. Interactive mocks render a meaningful default state on the server.
2. **Metadata** via a single `buildMetadata()` helper: unique `<title>` (≤ 60 chars, pattern `"{Page} | Chikitsa ERP"`), meta description (≤ 155), canonical URL, Open Graph + Twitter cards, `robots` from CMS (index/noindex). Dynamic OG images with the brand style.
3. **Headings**: exactly one H1 per page; logical H2/H3 order.
4. **Structured data (JSON-LD)**, typed with `schema-dts`:
   - Site-wide: `Organization` (name, logo, sameAs socials, contactPoint) + `WebSite` (with `SearchAction` if search exists).
   - Home & `/modules/*`: `SoftwareApplication` (applicationCategory `BusinessApplication`, operatingSystem `Web`, offers when pricing public).
   - `/contact`, footer data: `LocalBusiness` (or `Organization` with `address`) — **name, address, phone identical to Google Business Profile**, `geo`, `openingHoursSpecification`, `hasMap`.
   - Blog: `BlogPosting` + `Person` author; case studies: `Article`; FAQ blocks: `FAQPage`; every non-home page: `BreadcrumbList`.
   - Validate with Google Rich Results Test in CI (schema unit tests).
5. **Sitemap** (`app/sitemap.ts`) generated from CMS with `lastModified`; **robots.ts** allows all, disallows `/studio`, `/api`; points to sitemap.
6. **URLs**: lowercase, hyphenated, no trailing slash, permanent redirects managed in CMS (`redirect` doc → `next.config` / middleware).
7. **Images**: `next/image`, descriptive alt from CMS (required field), explicit sizes, AVIF/WebP, lazy below fold, `priority` only for hero media.
8. **Internal linking**: module cards → module pages; related modules/posts blocks; footer links; breadcrumbs.
9. **Performance for SEO**: see §1 targets. Fonts via `next/font`; no layout shift from animations (animate transform/opacity only; reserve space for 3D canvas).
10. **i18n-ready**: route structure compatible with `next-intl`; when Hindi launches add `hreflang` alternates + `x-default`.
11. **Analytics**: GTM container ID from env; GA4 events: `generate_lead`, `cta_click` (location), `role_tab_change`, `module_card_click`, `scroll_depth` (25/50/75/100), `outbound_click`. Cookie consent banner (Consent Mode v2) before non-essential tags.
12. **Search Console**: verification meta tag from env; submit sitemap on deploy (document in README).
13. **404/500** pages styled, with links back to key pages; correct status codes.

### Google Business Profile support
- `siteSettings` holds the canonical NAP, hours, geo coordinates, GBP URL and map embed URL; used by footer, `/contact`, and `LocalBusiness` JSON-LD — single source of truth.
- `/contact` includes a "Find us on Google" link to the GBP listing and a lazy map facade.
- Document in README: link the GBP "Website" field to `https://<domain>/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.

---

## 9. CMS (Sanity) schemas

- **siteSettings** (singleton): siteName, tagline, logo, defaultSEO (title, description, ogImage), NAP (legalName, street, locality, region, postalCode, country, phone, email), geo (lat,lng), openingHours[], gbpUrl, mapEmbedUrl, socials[], appSignInUrl, currency (`INR`/`USD`…), locale, gtmId, announcementBar.
- **homePage** (singleton): one object per section in §6 with its eyebrow, heading (supporting a highlighted span), lead, bullets, CTAs; references to modules, roles, faqs, tiers.
- **module**: title, slug, number, category (enum clinical/operations/finance/platform), icon (lucide name), shortDescription, heroHeading, heroLead, body (portable text), features[], workflowSteps[], faq[] (ref), relatedModules[] (ref), targetKeyword, seo (object).
- **roleDashboard**: name, slug, greeting, scope, action, navs[], kpis[{label,value,note}], chart{title,labels[],values[]}, listTitle, items[{initials,title,subtitle,tag,tone}], can[], cannot[], order.
- **solution**, **caseStudy** (client, logo, metrics[], quote, body, seo), **post** (title, slug, excerpt, mainImage+alt, author ref, categories, publishedAt, updatedAt, body, seo), **author**, **category**, **comparison**, **faq** (question, answer), **pricingTier** (name, price, period, description, features[], cta, highlighted), **redirect** (from, to, permanent).
- **seo** object (reused): metaTitle, metaDescription, canonical, ogImage, noindex, keyword.
- Required-field validation on alt text, meta title/description length warnings.
- Studio desk structure: Settings, Home, Modules, Roles, Solutions, Blog, Case studies, Compare, Pricing, FAQs, Redirects.
- Preview: Sanity Presentation tool / draft mode; webhook → `/api/revalidate` with secret → `revalidateTag`.
- Seed script (`pnpm seed`) imports `content/seed/*.json` with **all copy in this file**.

---

## 10. Interaction & animation implementation notes

- Create `components/fx/Reveal.tsx` (Framer `whileInView`, `once: true`, `amount: 0.25`, variants up/left/right/zoomTilt) and use it everywhere; disabled → render children plainly when reduced motion.
- `GlowCard`: pointer handlers set CSS vars on the element via ref (no React state per move).
- Hero pointer tilt: `useMotionValue` + `useSpring`; no React re-render per frame.
- Marquee, alert feed, audit log: CSS keyframe loops on duplicated content; `aria-hidden` on the duplicate; pause on hover and when off-screen.
- Role tabs / analytics tabs / payment toggles / steppers: client components with local state; server renders default state.
- Bars & chart: animate with Framer (`animate={{ height }}`, `motion.path` with `d` interpolation via `flubber` or same-length paths).
- 3D: `components/fx/Orb3D.tsx` with R3F — sphere (MeshPhysicalMaterial + emissive), 3 torus rings, travelling sprites, `@react-three/postprocessing` Bloom (low settings). `dpr={[1, 1.75]}`, `frameloop="demand"` when not visible, pause via IntersectionObserver. Detect `navigator.hardwareConcurrency <= 4` or Save-Data → CSS fallback.
- No global keyboard shortcuts. All interactive mock controls are real `<button>`/`<input>` with labels; focus-visible ring (2px white, 3px offset).

---

## 11. Accessibility checklist
- Contrast ≥ 4.5:1 for all text including small labels (use `--dim` minimum).
- Tab order logical; skip-to-content link; menus/dialogs trap focus and close on Esc.
- Tabs use proper ARIA (`role=tablist/tab/tabpanel`), toggles use `aria-pressed`.
- Decorative SVG/3D `aria-hidden`; informative SVGs `role="img"` + `aria-label`.
- Mock UIs that look like data get an `aria-label` summary ("Sample doctor dashboard: 7 patients in queue…").
- Touch targets ≥ 44px. Forms: visible labels, inline errors, `aria-describedby`.
- Test with axe (Playwright `@axe-core/playwright`) in CI — zero serious/critical violations.

---

## 12. Environment variables
```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
SANITY_REVALIDATE_SECRET=
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GSC_VERIFICATION=
RESEND_API_KEY=
SALES_NOTIFY_EMAIL=
CRM_WEBHOOK_URL=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
NEXT_PUBLIC_APP_SIGNIN_URL=
```
Provide `.env.example`; never commit real values.

---

## 13. CI / quality gates (GitHub Actions)
1. `pnpm lint && pnpm typecheck`
2. `pnpm build`
3. Playwright e2e: nav anchors, mobile menu, role tabs switch content, steppers, slider updates balance, demo form validation + success (mocked), 404.
4. Playwright visual snapshots at 1440, 1024, 768, 390 widths for Home, a module page, blog post.
5. axe accessibility scan.
6. Lighthouse CI (mobile) against preview URL with budgets from §1 — fail the build below thresholds.
7. JSON-LD validation unit tests.

---

## 14. Build phases & acceptance criteria

**Phase 1 — Foundation**
Scaffold Next.js + TS + Tailwind v4 + shadcn; fonts; design tokens; `Header`, `MobileMenu`, `Footer`, `ScrollProgress`, `GridBackground`, `Aurora`, `Reveal`, `GlowCard`, buttons, tags, glass card. SEO helpers, `sitemap.ts`, `robots.ts`, Organization JSON-LD, GTM + consent.
✅ Empty home with header/footer passes Lighthouse 95+ all categories; mobile menu accessible.

**Phase 2 — Home page (static seed data)**
Build sections §6.1–6.17 in order with seed JSON; CSS-3D hero fallback first, then R3F scene lazily.
✅ Visual parity with the prototype at 1440 / 768 / 390; all interactions work; reduced motion respected; LCP < 2.0 s mobile; CLS < 0.05.

**Phase 3 — CMS**
Sanity schemas, Studio at `/studio`, seed import, wire Home to CMS, ISR + webhook revalidation, draft preview.
✅ Editing any heading in Studio updates the live page within 60 s; alt text required.

**Phase 4 — Content pages**
`/modules` + 19 module pages, `/pricing`, `/security`, `/contact` (NAP + map facade + LocalBusiness JSON-LD), `/demo`, `/about`, `/faq`, legal, 404.
✅ Every page: unique title/description, canonical, breadcrumbs, valid JSON-LD; sitemap lists all.

**Phase 5 — Growth**
Blog (list, post, categories, authors, ToC, related), case studies, compare pages, OG image generation, redirects manager, analytics events, demo form → CRM + email + Turnstile + rate limit.
✅ Test lead arrives in CRM and inbox; `generate_lead` visible in GA4 DebugView.

**Phase 6 — Hardening & launch**
CI gates (§13), security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), `README.md` with setup, content editing guide, GSC + GBP launch checklist.
✅ All CI gates green on main; production deploy on Vercel with custom domain + HTTPS.

---

## 15. Content & legal rules
- Never invent statistics, customer names, logos, testimonials or certifications for production copy. All dashboard/mock numbers are labelled **Sample data**.
- Product facts must match the HMS specification: 19 modules, 8 roles, Laravel 12 + React 18 stack, AES-256 encryption at rest, 2FA (TOTP) for admin roles, immutable audit logs, REST API v1, soft-delete only for clinical data.
- Mark unreleased features "Roadmap" (drug-interaction warnings, e-prescriptions, push/WhatsApp notifications, purchase orders, scheduled reports).
- Compliance wording reviewed by legal before launch.

---

## 16. Open questions for the product owner (do not block — use the defaults)
| Question | Default until answered |
|---|---|
| Production domain? | `chikitsaerp.com` |
| Default currency & locale? | INR, `en-IN` |
| Hindi / regional languages at launch? | English only; i18n-ready |
| CRM? | Generic webhook |
| Public pricing? | Hidden — "Talk to sales" |
| Company NAP for GBP? | Placeholder fields in `siteSettings` |
| Real customer logos / case studies? | Section hidden until CMS has entries |
