/** Public, build-time environment values with safe defaults (spec §12, §16). */

const trimSlash = (s: string) => s.replace(/\/+$/, "");

export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://chikitsaerp.com");

export const APP_SIGNIN_URL = process.env.NEXT_PUBLIC_APP_SIGNIN_URL || "https://app.chikitsaerp.com";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

export const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION || "";

/** Absolute URL for a site path ("/pricing" → "https://chikitsaerp.com/pricing"). */
export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return p === "/" ? SITE_URL : `${SITE_URL}${trimSlash(p)}`;
}
