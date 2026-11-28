import type { HomePage, RoleDashboard } from "@/lib/content/types";
import { formatTokens, type MoneyFormat } from "@/lib/money";
import { Reveal } from "@/components/fx/Reveal";
import { SectionHead } from "./parts";
import { RoleDashboards } from "./RoleDashboards";

/** Money tokens are resolved here on the server so the client island ships plain strings. */
function resolveMoney(role: RoleDashboard, money: MoneyFormat): RoleDashboard {
  const f = (s: string) => formatTokens(s, money);
  return {
    ...role,
    kpis: role.kpis.map((k) => ({ ...k, value: f(k.value), note: f(k.note) })),
    items: role.items.map((it) => ({ ...it, title: f(it.title), subtitle: f(it.subtitle) })),
  };
}

export function DashboardsSection({
  data,
  roles,
  money,
}: {
  data: HomePage["dashboards"];
  roles: RoleDashboard[];
  money: MoneyFormat;
}) {
  return (
    <section id="dashboards" aria-labelledby="dashboards-title" className="section-pad pt-10!">
      <div className="wrap">
        <SectionHead data={data} id="dashboards-title" align="center" />
        <Reveal variant="zoomTilt" amount={0.1}>
          <RoleDashboards roles={roles.map((r) => resolveMoney(r, money))} defaultSlug={data.defaultRole} />
        </Reveal>
      </div>
    </section>
  );
}
