"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { usePauseOffscreen } from "@/hooks/use-pause-offscreen";

const Orb3D = dynamic(() => import("@/components/fx/Orb3D"), { ssr: false });

/**
 * Hero client layer:
 *  - eased pointer tilt of the 3D stage (±12° Y, ±9° X) via CSS vars — no re-render per move
 *  - pauses every hero loop when off-screen / tab hidden
 *  - upgrades the CSS orb to the WebGL scene only when it's cheap to do so (spec §6.1, §10)
 */
export function HeroInteractive({ children, stage }: { children: ReactNode; stage: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);
  usePauseOffscreen(root);

  // Pointer tilt
  useEffect(() => {
    const el = root.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches)
      return;
    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty("--hx", px.toFixed(3));
      el.style.setProperty("--hy", py.toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      px = 0;
      py = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // WebGL upgrade: desktop-size viewport, capable device, no reduced motion / Save-Data, after the page is idle.
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const capable =
      matchMedia("(min-width: 1080px) and (prefers-reduced-motion: no-preference)").matches &&
      (nav.hardwareConcurrency ?? 0) > 4 &&
      !nav.connection?.saveData &&
      hasWebGL();
    if (!capable) return;
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => setWebgl(true), { timeout: 3000 });
    return () => cancel(id);
  }, []);

  return (
    <div ref={root} className="relative grid items-center gap-10 nav:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)]">
      {children}
      <div
        ref={stageRef}
        className="stage recede pointer-events-none"
        aria-hidden
        data-webgl={webgl ? "on" : "off"}
      >
        {/* Canvas first so the floating glass cards stay in front of it. */}
        {webgl && <Orb3D pointerTarget={root} />}
        {stage}
      </div>
    </div>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
