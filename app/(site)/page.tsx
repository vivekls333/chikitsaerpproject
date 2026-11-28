import { Hero } from "@/components/sections/hero/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { ModuleGrid } from "@/components/sections/ModuleGrid";
import { DashboardsSection } from "@/components/sections/DashboardsSection";
import { AISection } from "@/components/sections/AISection";
import { PatientSection } from "@/components/sections/PatientSection";
import { DoctorSection } from "@/components/sections/DoctorSection";
import { AppointmentsSection } from "@/components/sections/AppointmentsSection";
import { BillingSection } from "@/components/sections/BillingSection";
import { PharmacySection } from "@/components/sections/PharmacySection";
import { LabSection } from "@/components/sections/LabSection";
import { AnalyticsSection } from "@/components/sections/AnalyticsSection";
import { SecuritySection } from "@/components/sections/SecuritySection";
import { RolloutTimeline } from "@/components/sections/RolloutTimeline";
import { Plans } from "@/components/sections/Plans";
import { DemoCTA } from "@/components/sections/DemoCTA";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getFaqs,
  getHomePage,
  getModules,
  getPricingTiers,
  getRoleDashboards,
  getSiteSettings,
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { softwareApplicationSchema } from "@/lib/schema";
import type { MoneyFormat } from "@/lib/money";

export async function generateMetadata() {
  const s = await getSiteSettings();
  return buildMetadata({ title: s.defaultSeo.title, description: s.defaultSeo.description, path: "/", absoluteTitle: true });
}

/** Home page (spec §6). Section order matters; each section is its own component. */
export default async function HomePage() {
  const [settings, home, modules, roles, tiers, faqs] = await Promise.all([
    getSiteSettings(),
    getHomePage(),
    getModules(),
    getRoleDashboards(),
    getPricingTiers(),
    getFaqs(),
  ]);
  const money: MoneyFormat = { currency: settings.currency, locale: settings.locale };

  return (
    <>
      <Hero data={home.hero} money={money} />
      <TechMarquee data={home.marquee} />
      <ModuleGrid data={home.platform} modules={modules} />
      <DashboardsSection data={home.dashboards} roles={roles} money={money} />
      <AISection data={home.ai} />
      <PatientSection data={home.patients} money={money} />
      <DoctorSection data={home.doctors} />
      <AppointmentsSection data={home.appointments} />
      <BillingSection data={home.billing} money={money} />
      <PharmacySection data={home.pharmacy} />
      <LabSection data={home.lab} />
      <AnalyticsSection data={home.analytics} money={money} />
      <SecuritySection data={home.security} />
      <RolloutTimeline data={home.rollout} />
      <Plans data={home.plans} tiers={tiers} />
      <DemoCTA data={home.demo} />
      <FAQ faqs={faqs} head={home.faq} />

      <JsonLd data={softwareApplicationSchema({ description: settings.defaultSeo.description, path: "/" })} />
    </>
  );
}
