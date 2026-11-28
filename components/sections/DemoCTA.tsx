import { PauseOffscreen } from "@/components/fx/PauseOffscreen";
import { Reveal } from "@/components/fx/Reveal";
import type { HomePage } from "@/lib/content/types";
import { RichHeading } from "./parts";
import { DemoForm } from "./DemoForm";

/** §6.16 Demo CTA band. Every page ends with this (spec §7). */
export function DemoCTA({ data }: { data: HomePage["demo"] }) {
  return (
    <section id="demo" aria-labelledby="demo-title" className="section-pad pt-10! pb-0!">
      <div className="wrap">
        <Reveal variant="zoomTilt" amount={0.15}>
          <PauseOffscreen className="glass cta">
            <div className="relative">
              <span className="eyebrow">{data.eyebrow}</span>
              <h2 id="demo-title" className="h2 my-[18px] text-[clamp(36px,5.4vw,72px)]!">
                <RichHeading text={data.heading} />
              </h2>
              {data.lead && <p className="lead mx-auto">{data.lead}</p>}
            </div>
            <DemoForm
              orgSizes={data.orgSizes}
              submitLabel={data.submitLabel}
              successHeading={data.successHeading}
              successBody={data.successBody}
            />
          </PauseOffscreen>
        </Reveal>
      </div>
    </section>
  );
}
