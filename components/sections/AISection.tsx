import { GlowCard } from "@/components/fx/GlowCard";
import { PauseOffscreen } from "@/components/fx/PauseOffscreen";
import { Reveal } from "@/components/fx/Reveal";
import { RoadmapBadge, Tag } from "@/components/ui/tag";
import { ModuleIcon } from "@/lib/icons";
import type { HomePage } from "@/lib/content/types";
import { alertFeed } from "@/content/mocks/home";
import { RichHeading } from "./parts";

/**
 * §6.5 Clinical intelligence. Honesty rule: nothing here claims AI the product doesn't have;
 * unshipped items carry the Roadmap badge.
 */
export function AISection({ data }: { data: HomePage["ai"] }) {
  return (
    <section id="ai" aria-labelledby="ai-title" className="section-pad">
      <div className="wrap">
        <Reveal variant="zoomTilt" amount={0.15}>
          <PauseOffscreen className="glass aiwrap">
            <div className="grid items-center gap-12 wide:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] wide:gap-16">
              <div>
                <span className="eyebrow">{data.eyebrow}</span>
                <h2 id="ai-title" className="h2 my-[18px]">
                  <RichHeading text={data.heading} />
                </h2>
                <p className="lead">{data.lead}</p>
                <ul className="mt-[34px] grid gap-4 sm:grid-cols-2">
                  {data.features.map((f) => {
                    return (
                      <GlowCard as="li" key={f.title} className="p-5">
                        <span className="ico-tile" aria-hidden>
                          <ModuleIcon name={f.icon} size={18} />
                        </span>
                        <h3 className="h3 mt-4 mb-2 text-base">
                          {f.title}
                          {f.roadmap && <RoadmapBadge className="ml-2 align-middle" />}
                        </h3>
                        <p className="text-[13.5px] text-mute">{f.body}</p>
                      </GlowCard>
                    );
                  })}
                </ul>
              </div>
              <div>
                <NeuralNet />
                <div className="vloop h-[252px]" role="img" aria-label="Sample live alert feed">
                  <ul aria-hidden>
                    {[...alertFeed, ...alertFeed].map((f, i) => (
                      <li key={i} className="fitem">
                        <Tag tone={f.tone}>{f.tag}</Tag>
                        <span className="flex-1 text-white">{f.text}</span>
                        <span className="small font-mono">{f.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </PauseOffscreen>
        </Reveal>
      </div>
    </section>
  );
}

const INPUTS: [number, number][] = [
  [40, 40],
  [40, 110],
  [40, 180],
];
const HIDDEN_A: [number, number][] = [
  [160, 70],
  [160, 150],
];
const HIDDEN_B: [number, number][] = [
  [270, 40],
  [270, 110],
  [270, 180],
];
const LINKS: [number, number, number, number][] = [
  [40, 40, 160, 70],
  [40, 110, 160, 70],
  [40, 110, 160, 150],
  [40, 180, 160, 150],
  [40, 40, 160, 150],
  [40, 180, 160, 70],
  [160, 70, 270, 110],
  [160, 150, 270, 110],
  [160, 70, 270, 40],
  [160, 150, 270, 180],
  [270, 40, 360, 110],
  [270, 110, 360, 110],
  [270, 180, 360, 110],
];

function NeuralNet() {
  return (
    <svg
      className="net mb-[18px] block w-full"
      viewBox="0 0 400 220"
      role="img"
      aria-label="Vitals, lab results and schedules feeding a single alert stream"
    >
      <g stroke="color-mix(in oklab, var(--accent) 60%, transparent)" strokeWidth="1">
        {LINKS.map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      <g fill="var(--accent-2)">
        {[...INPUTS, ...HIDDEN_A, ...HIDDEN_B].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={HIDDEN_A.some(([x]) => x === cx) ? 6 : 5} />
        ))}
      </g>
      <circle cx="360" cy="110" r="14" fill="var(--accent)" style={{ filter: "drop-shadow(0 0 12px var(--accent))" }} />
      <g fontFamily="var(--font-mono)" fontSize="9" fill="var(--muted)">
        <text x="4" y="28">VITALS</text>
        <text x="4" y="98">LABS</text>
        <text x="4" y="205">SCHEDULE</text>
        <text x="330" y="146">ALERT</text>
      </g>
    </svg>
  );
}
