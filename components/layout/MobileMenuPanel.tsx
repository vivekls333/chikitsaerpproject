"use client";

import type { RefObject } from "react";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { NavLink } from "@/lib/content/types";
import { LogoMark } from "./Logo";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nav: NavLink[];
  signInUrl: string;
  returnFocus: RefObject<HTMLButtonElement | null>;
};

/** Base UI Dialog: focus trap, Esc to close, focus returned to the burger. */
export function MobileMenuPanel({ open, onOpenChange, nav, signInUrl, returnFocus }: Props) {
  const close = () => onOpenChange(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[70] bg-ink/70 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          finalFocus={returnFocus}
          className="fixed inset-x-0 top-0 z-[71] max-h-dvh overflow-y-auto border-b border-line bg-[rgba(4,6,12,0.96)] shadow-2xl outline-none transition-[opacity,transform] duration-200 data-[ending-style]:-translate-y-2 data-[ending-style]:opacity-0 data-[starting-style]:-translate-y-2 data-[starting-style]:opacity-0"
        >
          <div className="wrap">
            <div className="flex h-[var(--header-h)] items-center justify-between">
              <Dialog.Title className="flex items-center gap-2.5 font-display text-xl font-bold text-white">
                <LogoMark />
                Menu
              </Dialog.Title>
              <Dialog.Close
                aria-label="Close menu"
                className="grid size-11 cursor-pointer place-items-center rounded-xl border border-line bg-white/4 text-white"
              >
                <X aria-hidden size={20} />
              </Dialog.Close>
            </div>
            <nav aria-label="Mobile" className="grid gap-1 pt-2.5 pb-6">
              {nav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="flex min-h-11 items-center border-b border-line px-1.5 py-3 text-base text-text"
                >
                  {l.label}
                </Link>
              ))}
              <a href={signInUrl} className="flex min-h-11 items-center border-b border-line px-1.5 py-3 text-base text-mute">
                Sign in
              </a>
              <Link href="/#demo" onClick={close} className="btn btn-primary mt-3">
                Book a demo
              </Link>
            </nav>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
