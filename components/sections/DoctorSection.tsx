import { Check, Plus } from "lucide-react";
import { GlowCard } from "@/components/fx/GlowCard";
import { Reveal } from "@/components/fx/Reveal";
import { Tag } from "@/components/ui/tag";
import type { HomePage } from "@/lib/content/types";
import { doctorConsult } from "@/content/mocks/home";
import { cn } from "@/lib/utils";
import { Checklist, RichHeading } from "./parts";

/** §6.7 Doctor portal — mock left, text right (text first on small screens). */
export function DoctorSection({ data }: { data: HomePage["doctors"] }) {
  const d = doctorConsult;
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="section-pad">
      <div className="wrap grid items-center gap-12 wide:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] wide:gap-16">
        <Reveal variant="right" className="max-wide:order-1 wide:order-2">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 id="doctors-title" className="h2 my-[18px]">
            <RichHeading text={data.heading} />
          </h2>
          <p className="lead">{data.lead}</p>
          <Checklist items={data.bullets} />
        </Reveal>

        <Reveal variant="left" className="order-2 wide:order-1">
          <GlowCard
            className="mock grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]"
            role="img"
            aria-label="Sample consultation view: doctor's queue of four patients beside an unsigned visit note coded J06.9."
          >
            <div aria-hidden>
              <div className="label-mono mb-2.5">Today&apos;s queue</div>
              <ul className="grid gap-2">
                {d.queue.map((q) => (
                  <li
                    key={q.name}
                    className={cn("field", q.active && "border-brand! bg-brand/14!")}
                  >
                    <div className={cn("text-[13px]", q.active && "font-semibold text-white")}>{q.name}</div>
                    <div className="small">{q.detail}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div aria-hidden>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="label-mono">Consultation · MR draft</span>
                <Tag tone="warn">Unsigned</Tag>
              </div>
              <div className="grid gap-2">
                <div className="field">
                  <div className="label-mono">Chief complaint</div>
                  <div className="mt-1">{d.complaint}</div>
                </div>
                <div className="field">
                  <div className="label-mono">Assessment &amp; plan</div>
                  <div className="mt-1">{d.plan}</div>
                </div>
                <div className="field flex items-center gap-2.5">
                  <Tag tone="info" className="font-mono">
                    {d.icd.code}
                  </Tag>
                  <span className="text-[12.5px]">{d.icd.label}</span>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="chip">
                  <Plus size={12} /> Prescription
                </span>
                <span className="chip">
                  <Plus size={12} /> Lab order
                </span>
                <span className="chip chip-yes">
                  <Check size={12} strokeWidth={3} /> Complete visit
                </span>
              </div>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
