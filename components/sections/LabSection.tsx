import { Reveal } from "@/components/fx/Reveal";
import { Tag } from "@/components/ui/tag";
import type { HomePage } from "@/lib/content/types";
import { labOrder } from "@/content/mocks/home";
import { Checklist, RichHeading } from "./parts";
import { LabStepper } from "./Steppers";

/** §6.11 Laboratory — interactive order pipeline left, text right. */
export function LabSection({ data }: { data: HomePage["lab"] }) {
  return (
    <section id="lab" aria-labelledby="lab-title" className="section-pad">
      <div className="wrap grid items-center gap-12 wide:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] wide:gap-16">
        <Reveal variant="right" className="max-wide:order-1 wide:order-2">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 id="lab-title" className="h2 my-[18px]">
            <RichHeading text={data.heading} />
          </h2>
          <p className="lead">{data.lead}</p>
          <Checklist items={data.bullets} />
        </Reveal>
        <Reveal variant="left" className="order-2 wide:order-1">
          <div className="glass mock">
            <LabStepper title={labOrder.title} stages={labOrder.stages} defaultStage={labOrder.defaultStage}>
              <div className="mt-[22px] overflow-x-auto">
                <table className="res">
                  <caption className="sr-only">Sample CBC results</caption>
                  <thead>
                    <tr>
                      <th scope="col">Test</th>
                      <th scope="col">Result</th>
                      <th scope="col">Reference</th>
                      <th scope="col">Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {labOrder.results.map((r) => (
                      <tr key={r.test}>
                        <td>{r.test}</td>
                        <td className="font-mono text-white">{r.value}</td>
                        <td className="small">{r.ref}</td>
                        <td>
                          <Tag tone={r.tone}>{r.flag}</Tag>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </LabStepper>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
