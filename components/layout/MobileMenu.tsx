"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Menu } from "lucide-react";
import type { NavLink } from "@/lib/content/types";

/** The dialog (Base UI) is fetched on first tap, so it costs nothing on first load. */
const MobileMenuPanel = dynamic(() => import("./MobileMenuPanel").then((m) => m.MobileMenuPanel), { ssr: false });

/** Below 920px: 44×44 burger that opens a full-width, focus-trapped menu panel (spec §5). */
export function MobileMenu({ nav, signInUrl }: { nav: NavLink[]; signInUrl: string }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={burger}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-haspopup="dialog"
        onPointerEnter={() => setLoaded(true)}
        onFocus={() => setLoaded(true)}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        className="ml-auto grid size-11 cursor-pointer place-items-center rounded-xl border border-line bg-white/4 text-white nav:hidden"
      >
        <Menu aria-hidden size={20} />
      </button>
      {loaded && (
        <MobileMenuPanel open={open} onOpenChange={setOpen} nav={nav} signInUrl={signInUrl} returnFocus={burger} />
      )}
    </>
  );
}
