"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check, Lock, X } from "lucide-react";
import type { RoleDashboard } from "@/lib/content/types";
import { Tag } from "@/components/ui/tag";
import { track } from "@/components/analytics/consent";

/**
 * §6.4 Interactive role dashboards. WAI-ARIA tabs with arrow/Home/End keys and roving tabindex.
 * The server renders the default role; switching re-staggers KPIs and list rows (CSS pop) while
 * the bars stay mounted so their heights animate (700ms). Heights are reserved: no layout jump.
 */
export function RoleDashboards({ roles, defaultSlug }: { roles: RoleDashboard[]; defaultSlug: string }) {
  const initial = Math.max(
    0,
    roles.findIndex((r) => r.slug === defaultSlug),
  );
  const [active, setActive] = useState(initial);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = roles[active];

  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
    track("role_tab_change", { role: roles[i].slug });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = roles.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  const summary = `Sample ${r.name} dashboard. ${r.kpis.map((k) => `${k.label}: ${k.value}`).join(", ")}.`;

  return (
    <>
      <div
        role="tablist"
        aria-label="Choose a role"
        className="mt-[34px] flex flex-wrap justify-center gap-2"
        onKeyDown={onKeyDown}
      >
        {roles.map((role, i) => (
          <button
            key={role.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`role-tab-${role.slug}`}
            aria-selected={i === active}
            aria-controls="role-panel"
            tabIndex={i === active ? 0 : -1}
            className="tab"
            onClick={() => select(i)}
          >
            {role.name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="role-panel"
        aria-labelledby={`role-tab-${r.slug}`}
        className="glass mt-10 overflow-hidden rounded-[26px]! p-0"
      >
        <p className="sr-only" aria-live="polite">
          {summary}
        </p>
        <div aria-hidden>
          <div className="dbar">
            <div className="dots">
              <i />
              <i />
              <i />
            </div>
            <div className="url">
              <Lock size={12} strokeWidth={2.4} />
              <span className="font-mono">app.chikitsaerp.com/{r.slug}</span>
            </div>
            <span className="small ml-auto shrink-0">Sample data</span>
          </div>
          <div className="flex min-h-[540px]">
            <div className="dside max-nav:hidden">
              <div className="label-mono px-3 pt-1 pb-2.5">{r.name}</div>
              <ul key={r.slug} className="pop grid gap-1">
                {r.navs.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-[18px] p-4 sm:p-6">
              <div key={`h-${r.slug}`} className="pop flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-display text-[22px] font-semibold text-white">{r.greeting}</div>
                  <div className="small">Scope: {r.scope}</div>
                </div>
                <span className="btn btn-primary min-h-10 cursor-default text-[13.5px]">{r.action}</span>
              </div>

              <div key={`k-${r.slug}`} className="grid grid-cols-2 gap-3.5 nav:grid-cols-4">
                {r.kpis.map((k, i) => (
                  <div key={k.label} className="kpi pop" style={{ ["--d" as string]: `${i * 0.06}s` }}>
                    <span className="label-mono">{k.label}</span>
                    <strong>{k.value}</strong>
                    <span className="text-xs text-[var(--ok)]">{k.note}</span>
                  </div>
                ))}
              </div>

              <div className="grid gap-3.5 nav:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                <div className="panel">
                  <div className="ptitle">
                    <span>{r.chart.title}</span>
                    <span className="small">This week</span>
                  </div>
                  <div className="bars">
                    {r.chart.values.map((v, i) => (
                      <div className="bar" key={i}>
                        <i style={{ height: `${v}%` }} />
                        <span>{r.chart.labels[i]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="panel">
                  <div className="ptitle">
                    <span>{r.listTitle}</span>
                    <span className="live">Live</span>
                  </div>
                  <ul key={`l-${r.slug}`}>
                    {r.items.map((it, i) => (
                      <li key={it.title} className="li pop" style={{ ["--d" as string]: `${0.1 + i * 0.06}s` }}>
                        <span className="av">{it.initials}</span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-white">{it.title}</div>
                          <div className="small">{it.subtitle}</div>
                        </div>
                        <Tag tone={it.tone}>{it.tag}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div key={`p-${r.slug}`} className="pop flex min-h-[34px] flex-wrap gap-2">
                {r.can.map((p) => (
                  <span key={p} className="chip chip-yes">
                    <Check size={12} strokeWidth={3} />
                    {p}
                  </span>
                ))}
                {r.cannot.map((p) => (
                  <span key={p} className="chip chip-no">
                    <X size={12} strokeWidth={3} />
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
