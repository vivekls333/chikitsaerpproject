import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Tone = "ok" | "warn" | "alert" | "info";

const toneClass: Record<Tone, string> = {
  ok: "bg-[var(--ok-bg)] text-[var(--ok)]",
  warn: "bg-[var(--warn-bg)] text-[var(--warn)]",
  alert: "bg-[var(--alert-bg)] text-[var(--alert)]",
  info: "bg-[var(--info-bg)] text-[var(--info)]",
};

/** Status pill (spec §4.3). */
export function Tag({ tone = "info", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return <span className={cn("tag", toneClass[tone], className)}>{children}</span>;
}

/** "Roadmap" badge for anything not shipped yet (spec §6.5, §15). */
export function RoadmapBadge({ className }: { className?: string }) {
  return <span className={cn("roadmap", className)}>Roadmap</span>;
}
