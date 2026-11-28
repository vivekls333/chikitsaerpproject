import { Reveal } from "@/components/fx/Reveal";
import type { HomePage } from "@/lib/content/types";
import type { MoneyFormat } from "@/lib/money";
import { invoice } from "@/content/mocks/home";
import { Checklist, RichHeading } from "./parts";
import { InvoiceMock } from "./InvoiceMock";

/** §6.9 Billing & insurance — text left, interactive invoice right. */
export function BillingSection({ data, money }: { data: HomePage["billing"]; money: MoneyFormat }) {
  return (
    <section id="billing" aria-labelledby="billing-title" className="section-pad">
      <div className="wrap grid items-center gap-12 wide:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] wide:gap-16">
        <Reveal variant="left">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 id="billing-title" className="h2 my-[18px]">
            <RichHeading text={data.heading} />
          </h2>
          <p className="lead">{data.lead}</p>
          <Checklist items={data.bullets} />
        </Reveal>
        <Reveal variant="right">
          <div className="glass mock">
            <InvoiceMock {...invoice} money={money} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
