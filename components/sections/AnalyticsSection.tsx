import { Reveal } from "@/components/fx/Reveal";
import type { HomePage } from "@/lib/content/types";
import { formatTokens, type MoneyFormat } from "@/lib/money";
import { analyticsSeries } from "@/content/mocks/home";
import { RichHeading } from "./parts";
import { AnalyticsTabs, type AnalyticsSeriesView } from "./AnalyticsTabs";

/** Normalises 12 values into a 600×220 viewBox (same maths as the prototype). */
function toPaths(values: number[]) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [Math.round((i * 600) / (values.length - 1)), Math.round(196 - ((v - min) / span) * 160)]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return { line, area: `${line} L600 220 L0 220 Z` };
}

/** §6.12 Reports & analytics. */
export function AnalyticsSection({ data, money }: { data: HomePage["analytics"]; money: MoneyFormat }) {
  const series: AnalyticsSeriesView[] = analyticsSeries.map((s) => ({
    id: s.id,
    label: s.label,
    metric: s.metric,
    big: formatTokens(s.big, money),
    reports: s.reports,
    ...toPaths(s.values),
  }));

  return (
    <section id="analytics" aria-labelledby="analytics-title" className="section-pad">
      <div className="wrap">
        <AnalyticsTabs
          series={series}
          head={
            <Reveal>
              <span className="eyebrow">{data.eyebrow}</span>
              <h2 id="analytics-title" className="h2 my-[18px]">
                <RichHeading text={data.heading} />
              </h2>
              <p className="lead">{data.lead}</p>
            </Reveal>
          }
        />
      </div>
    </section>
  );
}
