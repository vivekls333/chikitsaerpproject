"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";
import { requestDemo } from "@/app/actions/demo";
import type { DemoFormState } from "@/lib/demo-schema";
import { track } from "@/components/analytics/consent";

type Props = {
  orgSizes: string[];
  submitLabel: string;
  successHeading: string;
  successBody: string;
};

const FIELD_LABEL = "grid gap-1.5 text-left text-xs text-mute";

/**
 * §6.16 Demo request form. Works without JS (plain POST to the server action).
 * With JS: inline errors, no page reload, and a `generate_lead` dataLayer event on success.
 */
export function DemoForm({ orgSizes, submitLabel, successHeading, successBody }: Props) {
  const [state, action, pending] = useActionState<DemoFormState, FormData>(requestDemo, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Attribution fields, filled client-side.
  useEffect(() => {
    const f = formRef.current;
    if (!f) return;
    const set = (name: string, value: string) => {
      const input = f.elements.namedItem(name) as HTMLInputElement | null;
      if (input) input.value = value;
    };
    const params = new URLSearchParams(location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]
      .filter((k) => params.has(k))
      .map((k) => `${k}=${params.get(k)}`)
      .join("&");
    set("utm", utm);
    set("page", location.pathname);
    set("referrer", document.referrer);
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      track("generate_lead", { form: "demo", page: location.pathname });
      successRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="relative mx-auto mt-[38px] flex max-w-[560px] flex-col items-center gap-3 outline-none"
      >
        <CheckCircle2 aria-hidden size={40} className="text-[var(--ok)]" />
        <p className="font-display text-2xl font-semibold text-white">{successHeading}</p>
        <p className="text-mute">{successBody}</p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors : {};
  const values = state.status === "error" ? state.values : {};
  const err = (name: keyof typeof errors) =>
    errors[name] ? (
      <span id={`demo-${name}-error`} className="text-[12.5px] text-[var(--alert)]">
        {errors[name]}
      </span>
    ) : null;
  const a11y = (name: keyof typeof errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `demo-${name}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      action={action}
      noValidate
      className="relative mx-auto mt-[38px] grid max-w-[980px] gap-3 text-left sm:grid-cols-2 wide:grid-cols-[repeat(4,minmax(0,1fr))_auto]"
    >
      <label className={FIELD_LABEL}>
        Full name
        <input className="input" name="name" type="text" autoComplete="name" required defaultValue={values.name} placeholder="Dr. Jane Cooper" {...a11y("name")} />
        {err("name")}
      </label>
      <label className={FIELD_LABEL}>
        Work email
        <input className="input" name="email" type="email" autoComplete="email" required defaultValue={values.email} placeholder="jane@hospital.org" {...a11y("email")} />
        {err("email")}
      </label>
      <label className={FIELD_LABEL}>
        <span>
          Phone <span className="text-dim">(optional)</span>
        </span>
        <input className="input" name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={values.phone} placeholder="+91 98765 43210" {...a11y("phone")} />
        {err("phone")}
      </label>
      <label className={FIELD_LABEL}>
        Organisation size
        <select className="input" name="orgSize" required defaultValue={values.orgSize ?? orgSizes[0]} {...a11y("orgSize")}>
          {orgSizes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {err("orgSize")}
      </label>

      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="utm" />
      <input type="hidden" name="page" />
      <input type="hidden" name="referrer" />

      <div className="flex items-start sm:col-span-2 wide:col-span-1 wide:pt-[22px]">
        <button type="submit" className="btn btn-primary min-h-12 w-full" disabled={pending}>
          {pending ? "Sending…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
