import { GlowCard } from "@/components/fx/GlowCard";
import { PauseOffscreen } from "@/components/fx/PauseOffscreen";
import { Reveal } from "@/components/fx/Reveal";
import type { HomePage } from "@/lib/content/types";
import { auditLog } from "@/content/mocks/home";
import { RichHeading } from "./parts";

/**
 * §6.13 Security & compliance. Wording rule: "HIPAA-grade" / "built to support HIPAA and DPDP" —
 * never "HIPAA certified" (no such certification exists).
 */
export function SecuritySection({ data }: { data: HomePage["security"] }) {
  return (
    <section id="security" aria-labelledby="security-title" className="section-pad">
      <div className="wrap grid items-center gap-12 wide:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] wide:gap-16">
        <Reveal variant="left">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 id="security-title" className="h2 my-[18px]">
            <RichHeading text={data.heading} />
          </h2>
          <p className="lead">{data.lead}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {data.cards.map((c) => (
              <GlowCard as="li" key={c.title} className="p-[18px]">
                <h3 className="font-mono text-[13px] text-brand-2">{c.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-mute">{c.body}</p>
              </GlowCard>
            ))}
          </ul>
        </Reveal>

        <Reveal variant="right">
          <PauseOffscreen className="glass mock">
            <div className="mb-3 flex items-center justify-between">
              <span className="label-mono">Audit stream</span>
              <span className="live">Recording</span>
            </div>
            <div className="vloop h-[300px]" role="img" aria-label="Sample audit log: record views, vital entries, invoice updates, failed sign-ins and exports, each with user and timestamp.">
              <ul aria-hidden style={{ ["--dur" as string]: "26s" }}>
                {[...auditLog, ...auditLog].map((l, i) => (
                  <li key={i} className="lrow">
                    <span>{l.time}</span>
                    <b>{l.action}</b>
                    <span className="truncate">{l.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </PauseOffscreen>
        </Reveal>
      </div>
    </section>
  );
}
