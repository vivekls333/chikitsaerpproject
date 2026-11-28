"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { BarChart3 } from "lucide-react";

export type AnalyticsSeriesView = {
  id: string;
  label: string;
  metric: string;
  big: string;
  line: string;
  area: string;
  reports: string[];
};

const MONTHS = ["Jan", "Mar", "May", "Jul", "Sep", "Nov"];

/**
 * §6.12 Report tabs → big metric + 12-month area chart. Paths are precomputed on the server and
 * always have 12 points, so the browser morphs them with a CSS `d` transition (no chart library).
 */
export function AnalyticsTabs({ series, head }: { series: AnalyticsSeriesView[]; head: ReactNode }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = series[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const last = series.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-7">
        {head}
        <div role="tablist" aria-label="Report type" className="flex flex-wrap gap-2" onKeyDown={onKeyDown}>
          {series.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`report-tab-${t.id}`}
              aria-selected={i === active}
              aria-controls="report-panel"
              tabIndex={i === active ? 0 : -1}
              className="tab"
              onClick={() => setActive(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        id="report-panel"
        aria-labelledby={`report-tab-${s.id}`}
        className="glass mock mt-10 p-5! sm:p-7!"
      >
        <div className="grid gap-7 nav:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="label-mono">{s.metric}</div>
                <div className="font-display text-[40px] font-semibold tracking-[-0.03em] text-white">{s.big}</div>
              </div>
              <span className="small">Sample data · last 12 months</span>
            </div>
            <svg className="mt-3.5 block h-auto w-full" viewBox="0 0 600 220" role="img" aria-label={`${s.metric} trend over the last 12 months, sample data`}>
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity=".45" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="rgba(148,180,255,.1)">
                {[50, 100, 150, 200].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} />
                ))}
              </g>
              <path className="chart-area" d={s.area} style={{ d: `path("${s.area}")` } as CSSProperties} fill="url(#chart-fill)" />
              <path
                className="chart-line"
                d={s.line}
                style={{ d: `path("${s.line}")` } as CSSProperties}
                fill="none"
                stroke="var(--accent-2)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="small mt-1.5 flex justify-between font-mono" aria-hidden>
              {MONTHS.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="label-mono mb-3">Included reports</div>
            <ul key={s.id}>
              {s.reports.map((r, i) => (
                <li key={r} className="li pop" style={{ ["--d" as string]: `${i * 0.05}s` }}>
                  <span className="av bg-brand/22!" aria-hidden>
                    <BarChart3 size={14} />
                  </span>
                  <span className="flex-1 text-white">{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <span className="chip">Export PDF</span>
              <span className="chip">Export Excel</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
