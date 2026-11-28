"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type RevealVariant = "up" | "left" | "right" | "zoomTilt";

type Props = {
  children: ReactNode;
  variant?: RevealVariant;
  /** seconds */
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "header";
  /** Fraction of the element that must be visible before it reveals. */
  amount?: number;
  id?: string;
};

/** One shared IntersectionObserver per threshold for every Reveal on the page. */
const observers = new Map<number, IntersectionObserver>();
function getObserver(amount: number) {
  let io = observers.get(amount);
  if (!io) {
    io = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          obs.unobserve(e.target);
        }
      },
      { threshold: amount },
    );
    observers.set(amount, io);
  }
  return io;
}

/**
 * Scroll reveal (spec §4.4, §10): fade + rise + de-blur, or from-left / from-right / zoom-tilt.
 * The animation is CSS (globals.css, [data-reveal]); JS only flips data-shown once.
 * Content is always in the server HTML, and stays visible without JS (hidden state is scoped to html.js).
 * Reduced motion → instant opacity change. Don't wrap above-the-fold content (it would delay LCP).
 */
export function Reveal({ children, variant = "up", delay = 0, className, as: Tag = "div", amount = 0.25, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver(amount);
    io.observe(el);
    return () => io.unobserve(el);
  }, [amount]);

  return (
    <Tag
      ref={ref as never}
      id={id}
      data-reveal={variant}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
