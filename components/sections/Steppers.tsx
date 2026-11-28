"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Tag } from "@/components/ui/tag";

function StepButtons({
  labels,
  active,
  onSelect,
  groupLabel,
  compact,
}: {
  labels: string[];
  active: number;
  onSelect: (i: number) => void;
  groupLabel: string;
  compact?: boolean;
}) {
  return (
    <div className="steps" role="group" aria-label={groupLabel} style={{ ["--n" as string]: labels.length }}>
      {labels.map((label, i) => (
        <button
          key={label}
          type="button"
          className="step"
          data-state={i < active ? "done" : i === active ? "active" : "todo"}
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
          style={compact ? { minHeight: 76, fontSize: 11.5 } : undefined}
        >
          <span className="dot" aria-hidden>
            {i + 1}
          </span>
          {label}
        </button>
      ))}
    </div>
  );
}

/** §6.8 Appointment lifecycle stepper with "What happens now" and an Advance button that cycles. */
export function AppointmentStepper({
  id,
  stages,
  defaultStage,
}: {
  id: string;
  stages: { label: string; note: string }[];
  defaultStage: number;
}) {
  const [active, setActive] = useState(defaultStage);
  const pct = ((active + 1) / stages.length) * 100;
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="label-mono">Appointment · {id}</span>
        <Tag tone="info">{stages[active].label}</Tag>
      </div>
      <StepButtons
        labels={stages.map((s) => s.label)}
        active={active}
        onSelect={setActive}
        groupLabel="Appointment stages"
      />
      <div className="track" aria-hidden>
        <i style={{ width: `${pct}%` }} />
      </div>
      <div className="field mt-[18px] min-h-[72px]" aria-live="polite">
        <div className="label-mono">What happens now</div>
        <div className="mt-1.5 text-white">{stages[active].note}</div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          className="btn btn-primary min-h-11"
          onClick={() => setActive((a) => (a + 1) % stages.length)}
        >
          Advance stage <ArrowRight data-nudge aria-hidden size={15} strokeWidth={2.4} />
        </button>
        <span className="chip">↺ Rescheduled keeps history</span>
        <span className="chip chip-no">Cancelled needs a reason</span>
      </div>
    </>
  );
}

/** §6.11 Lab order pipeline: flowing particle + 6-stage stepper. Results table comes in as children. */
export function LabStepper({
  title,
  stages,
  defaultStage,
  children,
}: {
  title: string;
  stages: string[];
  defaultStage: number;
  children: ReactNode;
}) {
  const [active, setActive] = useState(defaultStage);
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="label-mono">{title}</span>
        <Tag tone="info">{stages[active]}</Tag>
      </div>
      <div className="pipe" aria-hidden>
        <i style={{ width: `${((active + 1) / stages.length) * 100}%` }} />
        <b />
      </div>
      <StepButtons labels={stages} active={active} onSelect={setActive} groupLabel="Lab order stages" compact />
      {children}
    </>
  );
}
