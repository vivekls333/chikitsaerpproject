import { FlaskConical, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import type { HomePage } from "@/lib/content/types";
import { formatMoney, type MoneyFormat } from "@/lib/money";
import { heroCards } from "@/content/mocks/home";
import { RichHeading } from "../parts";
import { HeroInteractive } from "./HeroInteractive";

/**
 * §6.1 Hero. Text is server-rendered and NOT wrapped in Reveal: the H1 is the LCP element.
 * The right side is a CSS-3D "care core" (orb, three orbital rings, floating glass cards);
 * HeroInteractive adds pointer tilt and swaps in WebGL on capable desktops.
 */
export function Hero({ data, money }: { data: HomePage["hero"]; money: MoneyFormat }) {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-[70px] pb-10 nav:min-h-[820px]">
      <div className="floor" aria-hidden />
      <div className="wrap">
        <HeroInteractive stage={<CssScene money={money} />}>
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/4 py-[7px] pr-3.5 pl-2 text-[13px] text-mute">
              <b className="rounded-full bg-linear-120 from-brand-2 to-brand px-[9px] py-[3px] text-[11.5px] font-semibold tracking-[0.04em] text-ink">
                {data.badge}
              </b>
              {data.pill}
            </span>
            <h1 id="hero-title" className="h1 mt-[26px] mb-6">
              <RichHeading text={data.heading} />
            </h1>
            <p className="mb-9 max-w-[560px] text-[clamp(17px,1.6vw,20px)] text-[#bcc8e0]">{data.lead}</p>
            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href={data.primaryCta.href} arrow data-cta="hero-primary">
                {data.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={data.secondaryCta.href}
                variant="ghost"
                icon={<Play aria-hidden size={16} fill="currentColor" />}
                data-cta="hero-secondary"
              >
                {data.secondaryCta.label}
              </ButtonLink>
            </div>
            <dl className="mt-14 grid grid-cols-2 overflow-hidden rounded-[18px] border border-line bg-ink/70 sm:grid-cols-4">
              {data.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse justify-end border-line p-[18px] not-last:border-r max-sm:nth-2:border-r-0 max-sm:nth-[-n+2]:border-b"
                >
                  <dt className="text-[12.5px] text-mute">{s.label}</dt>
                  <dd className="font-display text-[clamp(22px,2vw,28px)] font-semibold tracking-[-0.03em] whitespace-nowrap text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </HeroInteractive>
      </div>
    </section>
  );
}

function CssScene({ money }: { money: MoneyFormat }) {
  const c = heroCards;
  return (
    <div className="scene">
      <div className="ring r3">
        <i />
      </div>
      <div className="ring r2">
        <i />
      </div>
      <div className="ring r1">
        <i />
      </div>
      <div className="orb" />

      <div className="float glass fc1">
        <div className="flex items-center justify-between gap-3">
          <span className="label-mono">{c.vitals.label}</span>
          <span className="live">Live</span>
        </div>
        <svg className="ecg mt-1.5 block" width="200" height="46" viewBox="0 0 200 46" fill="none">
          <path
            d="M0 26h40l8-14 8 28 8-34 8 20h30l6-8 6 8h86"
            stroke="var(--accent-2)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="mt-1 flex gap-4 font-mono text-[13px] text-white">
          <span>{c.vitals.hr}</span>
          <span>{c.vitals.spo2}</span>
          <span className="text-[var(--warn)]">{c.vitals.bp}</span>
        </div>
      </div>

      <div className="float glass fc2">
        <span className="label-mono">{c.queue.label}</span>
        <div className="mt-1 font-display text-[30px] leading-[1.1] font-semibold text-white">
          {c.queue.count} <span className="text-sm font-normal text-mute">waiting</span>
        </div>
        <div className="mt-2 flex gap-1">
          <i className="h-1.5 flex-[3] rounded-full bg-brand" />
          <i className="h-1.5 flex-[2] rounded-full bg-brand-2" />
          <i className="h-1.5 flex-1 rounded-full bg-violet" />
        </div>
      </div>

      <div className="float glass fc3">
        <div className="flex items-center gap-3">
          <span className="ico-tile size-[34px]! rounded-[10px]!">
            <FlaskConical size={16} />
          </span>
          <div>
            <div className="text-[13px] font-semibold text-white">{c.lab.title}</div>
            <div className="small">{c.lab.subtitle}</div>
          </div>
        </div>
      </div>

      <div className="float glass fc4">
        <span className="label-mono">{c.revenue.label}</span>
        <div className="mt-1 font-display text-[26px] font-semibold text-white">
          {formatMoney(c.revenue.amount, money, "whole")}
        </div>
        <svg width="170" height="34" viewBox="0 0 170 34" fill="none">
          <path
            d="M0 28 L20 24 L40 26 L60 16 L80 19 L100 10 L120 13 L140 5 L170 8"
            stroke="var(--ok)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
