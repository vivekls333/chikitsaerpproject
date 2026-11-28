import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/content";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Aurora, GridBackground } from "@/components/fx/Background";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ScrollProgress } from "./ScrollProgress";
import { HashScrollFix } from "./HashScrollFix";

/** Header, footer, ambient background and site-wide JSON-LD. Shared by (site) and not-found. */
export async function SiteChrome({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <div className="relative overflow-clip">
      <a
        href="#main"
        className="btn btn-primary fixed top-3 left-3 z-[90] -translate-y-24 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <HashScrollFix />
      <GridBackground />
      <Aurora />
      <Header nav={settings.nav} />
      <main id="main" tabIndex={-1} className="relative z-[2] outline-none">
        {children}
      </main>
      <Footer settings={settings} />
      <JsonLd data={[organizationSchema(settings), websiteSchema(settings)]} />
    </div>
  );
}
