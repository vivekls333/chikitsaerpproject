"use client";

import { useEffect } from "react";

/**
 * Sections use `content-visibility: auto`, so off-screen sections start at an estimated height.
 * A smooth anchor jump picks its destination up front; as sections render on the way, the target
 * moves. When the scroll ends, this nudges the target to its exact position, repeating until it
 * is stable. Runs only on in-page hash navigation — nothing on initial render.
 */
const MAX_CORRECTIONS = 10;

export function HashScrollFix() {
  useEffect(() => {
    let cancel: (() => void) | null = null;

    const settle = (id: string) => {
      cancel?.();
      let tries = 0;
      let lastY = -1;
      let started = false;
      let noScrollTimer = 0;
      let raf = 0;

      const offsetOf = (el: HTMLElement) => {
        const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        return el.getBoundingClientRect().top - pad;
      };

      let verified = false;
      const correct = () => {
        const el = document.getElementById(id);
        if (!el) return cleanup();
        const delta = offsetOf(el);
        if (Math.abs(delta) <= 2) {
          // Nearby sections finish rendering a few frames later and can shift the target again,
          // so only stop once it has stayed on target for a moment.
          if (verified) return cleanup();
          verified = true;
          noScrollTimer = window.setTimeout(correct, 300);
          return;
        }
        verified = false;
        // Stop when the page can't scroll any further (position didn't move) or out of tries.
        if (window.scrollY === lastY || tries++ >= MAX_CORRECTIONS) return cleanup();
        lastY = window.scrollY;
        window.scrollBy({ top: delta, behavior: "instant" });
        // Corrections render more sections, which can shift the target again: re-check after layout.
        raf = requestAnimationFrame(() => (raf = requestAnimationFrame(correct)));
      };

      const onScroll = () => {
        started = true;
      };
      const onEnd = () => {
        window.removeEventListener("scrollend", onEnd);
        correct();
      };
      const cleanup = () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("scrollend", onEnd);
        window.clearTimeout(noScrollTimer);
        cancelAnimationFrame(raf);
        cancel = null;
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      // A plain boolean (not an inline `in` check) so TypeScript doesn't narrow `window` to never below.
      const hasScrollEnd: boolean = Reflect.has(window, "onscrollend");
      if (hasScrollEnd) {
        window.addEventListener("scrollend", onEnd);
        // If no scroll starts at all (already at the target), check once anyway.
        noScrollTimer = window.setTimeout(() => {
          if (!started) onEnd();
        }, 250);
      } else {
        // No `scrollend` (older Safari): poll until scrolling has stopped for 150ms.
        let last = -1;
        const poll = () => {
          if (window.scrollY === last) return correct();
          last = window.scrollY;
          noScrollTimer = window.setTimeout(poll, 150);
        };
        noScrollTimer = window.setTimeout(poll, 150);
      }
      cancel = cleanup;
    };

    const onHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) settle(id);
    };
    // Clicking a link to the hash already in the URL fires no hashchange — handle clicks too.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
      settle(decodeURIComponent(a.hash.slice(1)));
    };

    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    if (location.hash) onHash(); // deep link on first load
    return () => {
      cancel?.();
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
