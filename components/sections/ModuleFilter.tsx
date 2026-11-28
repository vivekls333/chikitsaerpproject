"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { track } from "@/components/analytics/consent";

type Category = { id: string; label: string };

/**
 * Filter toggles for the module grid (spec §6.3). The cards themselves are server-rendered
 * children; this only sets data-filter (CSS hides non-matching cards) and replays the
 * staggered pop-in on the cards that remain.
 */
export function ModuleFilter({
  categories,
  children,
  head,
}: {
  categories: Category[];
  children: ReactNode;
  head: ReactNode;
}) {
  const [cat, setCat] = useState("all");
  const grid = useRef<HTMLUListElement>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    // The server already rendered the "all" state; replaying it on mount would force 19 reflows.
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    let i = 0;
    for (const card of Array.from(el.children) as HTMLElement[]) {
      const visible = cat === "all" || card.dataset.cat === cat;
      card.hidden = !visible;
      card.classList.remove("pop");
      if (!visible) continue;
      card.style.setProperty("--d", `${(i++ * 0.04).toFixed(2)}s`);
      void card.offsetWidth; // restart the animation
      card.classList.add("pop");
    }
  }, [cat]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-7">
        {head}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter modules">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className="tab"
              aria-pressed={cat === c.id}
              onClick={() => {
                setCat(c.id);
                track("module_filter", { category: c.id });
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={grid}
        className="mt-10 grid gap-4 sm:grid-cols-2 nav:grid-cols-3 wide:grid-cols-4"
        aria-live="polite"
        aria-label="Modules"
      >
        {children}
      </ul>
    </>
  );
}
