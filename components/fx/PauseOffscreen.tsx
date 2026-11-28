"use client";

import { useRef, type ReactNode } from "react";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";
import { cn } from "@/lib/utils";

/**
 * Wraps server-rendered markup whose CSS loops (marquee, feeds, orbit) should stop
 * when off-screen or when the tab is hidden (spec §4.4).
 */
export function PauseOffscreen({
  children,
  className,
  as: Tag = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
} & Record<`aria-${string}`, string | boolean | undefined>) {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);
  return (
    <Tag ref={ref} className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}
