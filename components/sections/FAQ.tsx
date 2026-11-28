import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/fx/Reveal";
import { faqPageSchema } from "@/lib/schema";
import type { Faq, SectionHead } from "@/lib/content/types";
import { RichHeading } from "./parts";

/**
 * Short FAQ (spec §6.17) + FAQPage JSON-LD.
 * Native <details>/<summary>: keyboard and screen-reader support built in, zero JS,
 * and answers stay in the server HTML for crawlers.
 */
export function FAQ({ faqs, head, id = "faq" }: { faqs: Faq[]; head: SectionHead; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-pad">
      <div className="wrap grid gap-12 wide:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal>
          <span className="eyebrow">{head.eyebrow}</span>
          <h2 id={`${id}-title`} className="h2 mt-[18px] mb-[18px]">
            <RichHeading text={head.heading} />
          </h2>
          {head.lead && <p className="lead">{head.lead}</p>}
        </Reveal>
        <Reveal delay={0.08} className="glass px-6 py-2">
          {faqs.map((f) => (
            <details key={f.id} name={`${id}-group`} className="faq-item group border-line not-last:border-b">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[17px] font-semibold text-white [&::-webkit-details-marker]:hidden">
                {f.question}
                <ChevronDown
                  aria-hidden
                  size={18}
                  className="shrink-0 text-mute transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-mute">{f.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
      <JsonLd data={faqPageSchema(faqs)} />
    </section>
  );
}
