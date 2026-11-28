"use client";

import { useEffect, useState } from "react";
import { applyConsent, CONSENT_STORAGE_KEY, type ConsentChoice } from "./consent";

/** Fixed bottom banner: no layout shift. Shown only until the visitor chooses. */
export function ConsentBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
      setShow(!localStorage.getItem(CONSENT_STORAGE_KEY));
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const choose = (choice: ConsentChoice) => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {}
    applyConsent(choice);
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="glass fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-[720px] flex-wrap items-center gap-4 rounded-2xl! p-4 text-sm text-mute sm:inset-x-6 sm:bottom-6"
    >
      <p className="min-w-[240px] flex-1">
        We use cookies to measure how the site is used and improve it. Essential cookies are always on.
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={() => choose("denied")} className="btn btn-ghost min-h-11 px-4 text-sm">
          Essential only
        </button>
        <button type="button" onClick={() => choose("granted")} className="btn btn-primary min-h-11 px-4 text-sm">
          Accept all
        </button>
      </div>
    </div>
  );
}
