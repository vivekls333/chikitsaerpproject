"use client";

import { useEffect, type RefObject } from "react";

/**
 * Sets data-paused="true" on the element while it is off-screen or the tab is hidden.
 * globals.css pauses every CSS animation inside a paused subtree (spec §4.4).
 */
export function usePauseOffscreen<T extends HTMLElement>(ref: RefObject<T | null>, rootMargin = "100px") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    const apply = () => el.setAttribute("data-paused", String(!visible || document.hidden));

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        apply();
      },
      { rootMargin },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", apply);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", apply);
    };
  }, [ref, rootMargin]);
}
