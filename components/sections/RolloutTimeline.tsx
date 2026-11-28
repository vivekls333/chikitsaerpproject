import { Reveal } from "@/components/fx/Reveal";
import type { HomePage } from "@/lib/content/types";
import { SectionHead } from "./parts";

/**
 * §6.14 Rollout timeline. The gradient line draws in with a native CSS scroll-driven
 * animation (styles/mocks.css `.phases::before`) instead of GSAP — same effect, no JS.
 */
export function RolloutTimeline({ data }: { data: HomePage["rollout"] }) {
  return (
    <section id="rollout" aria-labelledby="rollout-title" className="section-pad pt-[60px]!">
      <div className="wrap">
        <SectionHead data={data} id="rollout-title" className="max-w-[720px]" />
        <ol className="phases">
          {data.phases.map((p, i) => (
            <Reveal as="li" key={p.title} className="ph" delay={i * 0.06}>
              <span className="small font-mono">{p.weeks}</span>
              <h3 className="mt-2 mb-1.5 font-display text-[17px] font-semibold text-white">{p.title}</h3>
              <p className="text-[13px] text-mute">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
