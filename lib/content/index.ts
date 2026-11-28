import "server-only";

import siteSettingsSeed from "@/content/seed/siteSettings.json";
import faqsSeed from "@/content/seed/faqs.json";
import homePageSeed from "@/content/seed/homePage.json";
import modulesSeed from "@/content/seed/modules.json";
import rolesSeed from "@/content/seed/roles.json";
import pricingTiersSeed from "@/content/seed/pricingTiers.json";
import type { Faq, HomePage, Module, PricingTier, RoleDashboard, SiteSettings } from "./types";

/**
 * Content access layer. Phases 1–2 read the seed JSON; Phase 3 swaps these
 * bodies for Sanity GROQ queries (tagged for revalidation) with the same return types.
 */

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettingsSeed as SiteSettings;
}

export async function getFaqs(): Promise<Faq[]> {
  return faqsSeed as Faq[];
}

export async function getHomePage(): Promise<HomePage> {
  return homePageSeed as HomePage;
}

export async function getModules(): Promise<Module[]> {
  return (modulesSeed as Module[]).toSorted((a, b) => a.number - b.number);
}

export async function getRoleDashboards(): Promise<RoleDashboard[]> {
  return (rolesSeed as RoleDashboard[]).toSorted((a, b) => a.order - b.order);
}

export async function getPricingTiers(): Promise<PricingTier[]> {
  return pricingTiersSeed as PricingTier[];
}

export type * from "./types";
