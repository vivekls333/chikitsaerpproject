import { Check, Search } from "lucide-react";
import { Reveal } from "@/components/fx/Reveal";
import { RoadmapBadge, Tag } from "@/components/ui/tag";
import type { HomePage } from "@/lib/content/types";
import { prescription, stock } from "@/content/mocks/home";
import { SectionHead } from "./parts";

const BAR_BG = {
  ok: "linear-gradient(90deg, var(--accent-2), var(--accent))",
  warn: "linear-gradient(90deg, #f59e0b, #fcd34d)",
  alert: "linear-gradient(90deg, #ef4444, #f87171)",
  info: "linear-gradient(90deg, var(--accent-2), var(--accent))",
} as const;

/** §6.10 Pharmacy & inventory — prescription builder + stock levels (bars grow on reveal). */
export function PharmacySection({ data }: { data: HomePage["pharmacy"] }) {
  return (
    <section id="pharmacy" aria-labelledby="pharmacy-title" className="section-pad">
      <div className="wrap">
        <SectionHead data={data} id="pharmacy-title" align="center" />
        <div className="mt-12 grid gap-5 nav:grid-cols-2">
          <Reveal variant="left" className="glass mock">
            <div className="flex items-center justify-between">
              <span className="label-mono">Prescription builder</span>
              <span className="small font-mono">{prescription.id}</span>
            </div>
            <div className="field mt-3.5 flex items-center gap-2.5" aria-hidden>
              <Search size={16} />
              <span className="text-dim">Search medication…</span>
            </div>
            <ul className="mt-3 grid gap-2.5" aria-label="Sample prescription">
              {prescription.items.map((m) => (
                <li key={m.name} className="field grid gap-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">{m.name}</span>
                    <span className="small font-mono">{m.duration}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag tone="info" className="font-mono">
                      {m.dose}
                    </Tag>
                    <Tag tone="ok">{m.timing}</Tag>
                    {m.note && <span className="small">{m.note}</span>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <span className="small">
                Interaction warnings <RoadmapBadge className="ml-1" />
              </span>
              <span className="chip chip-yes">
                <Check size={12} strokeWidth={3} /> Generate PDF
              </span>
            </div>
          </Reveal>

          <Reveal variant="right" className="glass mock">
            <div className="flex items-center justify-between gap-3">
              <span className="label-mono">Stock levels</span>
              <span className="small">Yellow mark = reorder level</span>
            </div>
            <ul className="mt-[18px] grid gap-3.5" aria-label="Sample stock levels">
              {stock.map((s) => (
                <li key={s.name}>
                  <div className="mb-[7px] flex items-center justify-between">
                    <span className="text-[13.5px] text-white">{s.name}</span>
                    <Tag tone={s.tone}>{s.tag}</Tag>
                  </div>
                  <div
                    className="sbar"
                    role="meter"
                    aria-valuenow={s.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${s.name}: ${s.pct}% on hand, reorder at ${s.reorder}%`}
                  >
                    <i style={{ ["--w" as string]: `${s.pct}%`, background: BAR_BG[s.tone] }} />
                    <em style={{ left: `${s.reorder}%` }} aria-hidden />
                  </div>
                  <div className="small mt-[5px] font-mono">
                    {s.meta} · {s.pct}% on hand
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
