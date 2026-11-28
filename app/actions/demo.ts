"use server";

import { demoRequestSchema, type DemoFormState } from "@/lib/demo-schema";

/**
 * Demo request server action (spec §6.16).
 * Phase 2: validate + honeypot only. Phase 5 adds Turnstile, Upstash rate limiting,
 * the CRM webhook and the Resend notification to sales.
 * Never log the submitted personal data.
 */
export async function requestDemo(_prev: DemoFormState, formData: FormData): Promise<DemoFormState> {
  // Honeypot: real people never see or fill this field. Pretend success so bots learn nothing.
  if (String(formData.get("company_website") ?? "").length > 0) return { status: "success" };

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    orgSize: String(formData.get("orgSize") ?? ""),
    utm: String(formData.get("utm") ?? ""),
    page: String(formData.get("page") ?? ""),
    referrer: String(formData.get("referrer") ?? ""),
  };

  const parsed = demoRequestSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Extract<DemoFormState, { status: "error" }>["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof fieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      status: "error",
      fieldErrors,
      values: { name: raw.name, email: raw.email, phone: raw.phone, orgSize: raw.orgSize },
    };
  }

  // TODO(Phase 5): verify Turnstile token, rate-limit by IP, POST to CRM_WEBHOOK_URL, email SALES_NOTIFY_EMAIL.
  return { status: "success" };
}
