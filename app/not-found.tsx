import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Chikitsa ERP" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="section-pad">
        <div className="wrap max-w-[760px] text-center">
          <span className="eyebrow">Error 404</span>
          <h1 className="h2 mt-[18px] mb-[18px]">This page isn&apos;t on the chart.</h1>
          <p className="lead mx-auto">The link may be old or mistyped. These will get you back on track.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <ButtonLink href="/" arrow>
              Go to home
            </ButtonLink>
            <ButtonLink href="/#platform" variant="ghost">
              See the platform
            </ButtonLink>
            <ButtonLink href="/#demo" variant="ghost">
              Book a demo
            </ButtonLink>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
