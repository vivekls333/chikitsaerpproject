import { Check } from "lucide-react";
import { GlowCard } from "@/components/fx/GlowCard";
import { Reveal } from "@/components/fx/Reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Tag } from "@/components/ui/tag";
import type { HomePage, PricingTier } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { SectionHead } from "./parts";

/** §6.15 Plans. Prices come from the CMS; empty → "Talk to sales" (pricing is private by default). */
export function Plans({ data, tiers }: { data: HomePage["plans"]; tiers: PricingTier[] }) {
  return (
    <section id="plans" aria-labelledby="plans-title" className="section-pad pt-[60px]!">
      <div className="wrap">
        <SectionHead data={data} id="plans-title" align="center" />
        <ul className="mt-11 grid gap-4 nav:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 0.06}>
              <GlowCard className={cn("flex h-full flex-col gap-[18px] rounded-3xl! p-[30px]", t.highlighted && "tier-hot")}>
                <div className="flex min-h-6 items-center justify-between">
                  <h3 className="label-mono">{t.name}</h3>
                  {t.badge && <Tag tone="info">{t.badge}</Tag>}
                </div>
                <div className="font-display text-[30px] font-semibold text-white">
                  {t.price ? (
                    <>
                      {t.price}
                      {t.period && <span className="text-base font-normal text-mute"> / {t.period}</span>}
                    </>
                  ) : (
                    data.emptyPriceLabel
                  )}
                </div>
                <p className="small">{t.description}</p>
                <ul className="grid gap-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-mute">
                      <span className="chk" aria-hidden>
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={t.cta.href}
                  variant={t.highlighted ? "primary" : "ghost"}
                  className="mt-auto"
                  data-cta={`plan-${t.id}`}
                >
                  {t.cta.label}
                </ButtonLink>
              </GlowCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
