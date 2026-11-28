"use client";

import Link from "next/link";
import { useRef, type ComponentPropsWithoutRef, type ElementType, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { useRichPointer } from "@/hooks/use-media-query";

const MAX_TILT_X = 4; // deg
const MAX_TILT_Y = 5; // deg

type GlowCardProps<T extends ElementType> = {
  as?: T;
  /** Turn off the 3D tilt but keep the spotlight. */
  noTilt?: boolean;
  /** Render as a next/link (server components can't pass Link itself across the client boundary). */
  href?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Glass card with a cursor-following spotlight and subtle tilt (spec §4.3).
 * Pointer moves write CSS variables straight to the element (rAF-throttled):
 * no React state, no re-render per move. Inert on touch and reduced motion.
 */
export function GlowCard<T extends ElementType = "div">({ as, noTilt, href, className, children, ...rest }: GlowCardProps<T>) {
  const Tag: ElementType = href ? Link : (as ?? "div");
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);
  const enabled = useRichPointer();

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!enabled || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (clientX - r.left) / r.width;
      const y = (clientY - r.top) / r.height;
      el.style.setProperty("--x", `${x * 100}%`);
      el.style.setProperty("--y", `${y * 100}%`);
      if (!noTilt) {
        el.style.setProperty("--rx", `${(0.5 - y) * 2 * MAX_TILT_X}deg`);
        el.style.setProperty("--ry", `${(x - 0.5) * 2 * MAX_TILT_Y}deg`);
      }
    });
  };

  const onPointerLeave = () => {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Tag
      ref={ref}
      {...(href && { href })}
      className={cn("glass glow-card", className)}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
