import { ListChecks, Lock } from "lucide-react";
import { GlowCard } from "@/components/fx/GlowCard";
import { Reveal } from "@/components/fx/Reveal";
import { Tag } from "@/components/ui/tag";
import type { HomePage } from "@/lib/content/types";
import { formatMoney, type MoneyFormat } from "@/lib/money";
import { patient } from "@/content/mocks/home";
import { Checklist, RichHeading } from "./parts";

/** §6.6 Patient management — text left, patient card + phone portal right. */
export function PatientSection({ data, money }: { data: HomePage["patients"]; money: MoneyFormat }) {
  const p = patient;
  return (
    <section id="patients" aria-labelledby="patients-title" className="section-pad">
      <div className="wrap grid items-center gap-12 wide:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] wide:gap-16">
        <Reveal variant="left">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 id="patients-title" className="h2 my-[18px]">
            <RichHeading text={data.heading} />
          </h2>
          <p className="lead">{data.lead}</p>
          <Checklist items={data.bullets} />
        </Reveal>

        <Reveal variant="right" className="relative pb-10">
          <GlowCard className="mock" role="img" aria-label={`Sample patient record for ${p.name}: allergy penicillin, care timeline of 4 recent events.`}>
            <div aria-hidden>
              <div className="flex items-center gap-4">
                <div className="grid size-[62px] place-items-center rounded-[18px] bg-linear-140 from-brand-2 to-brand font-display text-[22px] font-semibold text-ink">
                  {p.initials}
                </div>
                <div className="flex-1">
                  <div className="font-display text-[21px] font-semibold text-white">{p.name}</div>
                  <div className="small font-mono">{p.meta}</div>
                </div>
                <Tag tone="ok">{p.tag}</Tag>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {p.fields.map((f) => (
                  <div key={f.label} className="field">
                    <div className="label-mono">{f.label}</div>
                    <div className={f.alert ? "mt-1 text-[var(--alert)]" : "mt-1 font-mono"}>{f.value}</div>
                  </div>
                ))}
              </div>
              <div className="label-mono mt-[22px] mb-2.5">Care timeline</div>
              <ul className="tl">
                {p.timeline.map((t) => (
                  <li key={t.title}>
                    <b>{t.title}</b> · {t.detail} · <span className="font-mono">{t.when}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-[18px] flex flex-wrap gap-2">
                <span className="chip">
                  <Lock size={12} strokeWidth={2.4} />
                  Encrypted at rest
                </span>
                <span className="chip">
                  <ListChecks size={12} strokeWidth={2.4} />
                  Access audited
                </span>
              </div>
            </div>
          </GlowCard>

          <div className="phone" role="img" aria-label="Sample patient portal on a phone: next visit Tuesday 10:30, one new lab result.">
            <div className="screen" aria-hidden>
              <div className="notch" />
              <div className="small">{p.phone.greeting}</div>
              <div className="-mt-2 font-display text-lg font-semibold text-white">{p.phone.name}</div>
              <div className="rounded-2xl bg-linear-140 from-brand/45 to-brand-2/20 p-3">
                <div className="label-mono text-[#dbeafe]!">Next visit</div>
                <div className="mt-0.5 text-sm font-semibold text-white">{p.phone.nextVisit}</div>
                <div className="text-xs text-[#dbeafe]">{p.phone.doctor}</div>
              </div>
              <div className="field flex items-center justify-between px-3! py-2.5!">
                <span className="text-xs">Lab results</span>
                <Tag tone="info">1 new</Tag>
              </div>
              <div className="field flex items-center justify-between px-3! py-2.5!">
                <span className="text-xs">Outstanding</span>
                <span className="font-mono text-xs">{formatMoney(p.phone.outstanding, money)}</span>
              </div>
              <div className="rounded-xl bg-linear-120 from-brand-2 to-brand p-[11px] text-center text-[13px] font-semibold text-ink">
                Quick book
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
