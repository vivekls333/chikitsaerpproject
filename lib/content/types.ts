/**
 * Content types shared by the seed JSON (Phases 1–2) and Sanity (Phase 3+).
 * Keep these shapes stable: the UI depends on them, not on where data comes from.
 */

export type NavLink = { label: string; href: string };

export type FooterColumn = { title: string; links: NavLink[] };

export type SocialLink = { label: string; href: string };

export type OpeningHours = {
  /** schema.org day names, e.g. ["Monday","Tuesday"] */
  days: string[];
  opens: string; // "09:00"
  closes: string; // "18:00"
};

export type Nap = {
  legalName: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string; // ISO 3166-1 alpha-2, e.g. "IN"
  phone: string; // E.164
  email: string;
};

export type SiteSettings = {
  siteName: string;
  tagline: string;
  defaultSeo: { title: string; description: string };
  nap: Nap;
  geo: { lat: number | null; lng: number | null };
  openingHours: OpeningHours[];
  gbpUrl: string;
  mapEmbedUrl: string;
  socials: SocialLink[];
  currency: string; // ISO 4217
  locale: string; // BCP 47
  nav: NavLink[];
  footerColumns: FooterColumn[];
  legalLinks: NavLink[];
  announcementBar: { enabled: boolean; text: string; href: string };
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  /** true until the product owner has approved the wording */
  draft?: boolean;
};

/* ------------------------------------------------------------------ */
/* Home page (spec §6, §9 homePage / module / roleDashboard)            */
/* ------------------------------------------------------------------ */

export type ToneName = "ok" | "warn" | "alert" | "info";

/**
 * Heading strings support `*highlight*` (animated gradient span) and `\n` (line break).
 * Body strings may contain money tokens: `{money:48200}`, `{money:48200|compact}`, `{money:120|whole}`.
 */
export type SectionHead = { eyebrow: string; heading: string; lead?: string };
export type Bullet = { strong: string; text: string };
export type Cta = { label: string; href: string };

export type ModuleCategory = "clinical" | "operations" | "finance" | "platform";

export type Module = {
  number: number;
  slug: string;
  title: string;
  category: ModuleCategory;
  /** lucide icon name, see lib/icons.ts */
  icon: string;
  shortDescription: string;
};

export type RoleDashboard = {
  order: number;
  name: string;
  slug: string;
  greeting: string;
  scope: string;
  action: string;
  navs: string[];
  kpis: { label: string; value: string; note: string }[];
  chart: { title: string; labels: string[]; values: number[] };
  listTitle: string;
  items: { initials: string; title: string; subtitle: string; tag: string; tone: ToneName }[];
  can: string[];
  cannot: string[];
};

export type PricingTier = {
  id: string;
  name: string;
  /** Empty → render the "Talk to sales" label (spec §6.15, §16) */
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: Cta;
  highlighted: boolean;
  badge?: string;
};

export type HomePage = {
  hero: {
    badge: string;
    pill: string;
    heading: string;
    lead: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    stats: { value: string; label: string }[];
  };
  marquee: { label: string; items: string[] };
  platform: SectionHead & { categories: { id: "all" | ModuleCategory; label: string }[] };
  dashboards: SectionHead & { defaultRole: string };
  ai: SectionHead & { features: { icon: string; title: string; body: string; roadmap?: boolean }[] };
  patients: SectionHead & { bullets: Bullet[] };
  doctors: SectionHead & { bullets: Bullet[] };
  appointments: SectionHead;
  billing: SectionHead & { bullets: Bullet[] };
  pharmacy: SectionHead;
  lab: SectionHead & { bullets: Bullet[] };
  analytics: SectionHead;
  security: SectionHead & { cards: { title: string; body: string }[] };
  rollout: SectionHead & { phases: { weeks: string; title: string; body: string }[] };
  plans: SectionHead & { emptyPriceLabel: string };
  demo: SectionHead & {
    orgSizes: string[];
    submitLabel: string;
    successHeading: string;
    successBody: string;
  };
  faq: SectionHead;
};
