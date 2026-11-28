import { GoogleTagManager } from "@next/third-parties/google";
import { GTM_ID } from "@/lib/env";
import { ConsentBanner } from "./ConsentBanner";
import { CONSENT_STORAGE_KEY } from "./consent";

/**
 * GTM with Google Consent Mode v2 (spec §8.11). Everything non-essential defaults
 * to "denied" before GTM loads; a stored choice is re-applied on the next visit.
 * Renders nothing until NEXT_PUBLIC_GTM_ID is set.
 */
export function Analytics() {
  if (!GTM_ID) return null;

  const consentDefaults = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
try{var c=localStorage.getItem('${CONSENT_STORAGE_KEY}');if(c==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}
`;

  return (
    <>
      {/* Inline so it runs during parsing, before GTM (which loads after hydration). */}
      <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: consentDefaults }} />
      <GoogleTagManager gtmId={GTM_ID} />
      <ConsentBanner />
    </>
  );
}
