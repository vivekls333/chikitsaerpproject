import { GlowCard } from "@/components/fx/GlowCard";
import { Reveal } from "@/components/fx/Reveal";
import { ModuleIcon } from "@/lib/icons";
import type { HomePage, Module } from "@/lib/content/types";
import { RichHeading } from "./parts";
import { ModuleFilter } from "./ModuleFilter";

/** §6.3 Platform — 19 module cards, each linking to its SEO landing page. */
export function ModuleGrid({ data, modules }: { data: HomePage["platform"]; modules: Module[] }) {
  return (
    <section id="platform" aria-labelledby="platform-title" className="section-pad">
      <div className="wrap">
        <ModuleFilter
          categories={data.categories}
          head={
            <Reveal>
              <span className="eyebrow">{data.eyebrow}</span>
              <h2 id="platform-title" className="h2 my-[18px]">
                <RichHeading text={data.heading} />
              </h2>
              <p className="lead">{data.lead}</p>
            </Reveal>
          }
        >
          {modules.map((m) => {
            return (
              <li key={m.slug} data-cat={m.category} className="pop" style={{ ["--d" as string]: `${(m.number - 1) * 0.03}s` }}>
                <GlowCard
                  href={`/modules/${m.slug}`}
                  data-module={m.slug}
                  className="flex h-full min-h-[178px] flex-col gap-3 rounded-[20px]! p-[22px]"
                >
                  <div className="flex items-center justify-between">
                    <span className="ico-tile" aria-hidden>
                      <ModuleIcon name={m.icon} size={20} strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-[11px] text-dim">{String(m.number).padStart(2, "0")}</span>
                  </div>
                  <h3 className="h3">{m.title}</h3>
                  <p className="text-sm text-mute">{m.shortDescription}</p>
                </GlowCard>
              </li>
            );
          })}
        </ModuleFilter>
      </div>
    </section>
  );
}
