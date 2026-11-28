import type {
  BreadcrumbList,
  FAQPage,
  Organization,
  PostalAddress,
  SoftwareApplication,
  WebSite,
  WithContext,
} from "schema-dts";
import { absoluteUrl } from "./env";
import type { Faq, SiteSettings } from "./content/types";

/** JSON-LD builders (spec §8.4). Empty CMS fields are omitted, never faked. */

const ORG_ID = absoluteUrl("/#organization");
const SITE_ID = absoluteUrl("/#website");

function postalAddress(s: SiteSettings): PostalAddress | undefined {
  const n = s.nap;
  if (!n.street || !n.locality) return undefined;
  return {
    "@type": "PostalAddress",
    streetAddress: n.street,
    addressLocality: n.locality,
    ...(n.region && { addressRegion: n.region }),
    ...(n.postalCode && { postalCode: n.postalCode }),
    addressCountry: n.country,
  };
}

export function organizationSchema(s: SiteSettings): WithContext<Organization> {
  const address = postalAddress(s);
  const hasContact = Boolean(s.nap.phone || s.nap.email);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: s.siteName,
    ...(s.nap.legalName && { legalName: s.nap.legalName }),
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo-512.png"),
    slogan: s.tagline,
    ...(s.socials.length > 0 && { sameAs: s.socials.map((x) => x.href) }),
    ...(address && { address }),
    ...(hasContact && {
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        ...(s.nap.phone && { telephone: s.nap.phone }),
        ...(s.nap.email && { email: s.nap.email }),
        areaServed: s.nap.country,
        availableLanguage: ["en"],
      },
    }),
  };
}

export function websiteSchema(s: SiteSettings): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: s.siteName,
    url: absoluteUrl("/"),
    inLanguage: s.locale,
    publisher: { "@id": ORG_ID },
  };
}

export function softwareApplicationSchema(opts: {
  name?: string;
  description: string;
  path: string;
}): WithContext<SoftwareApplication> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: opts.name ?? "Chikitsa ERP",
    description: opts.description,
    url: absoluteUrl(opts.path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    publisher: { "@id": ORG_ID },
  };
}

export function faqPageSchema(faqs: Faq[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
