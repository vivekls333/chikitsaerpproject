export const CONSENT_STORAGE_KEY = "chikitsa-consent";

export type ConsentChoice = "granted" | "denied";

type Gtag = (...args: unknown[]) => void;

export function applyConsent(choice: ConsentChoice) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

/** Push a GA4 event through GTM's dataLayer (spec §8.11 event names). */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push({ event, ...params });
}
