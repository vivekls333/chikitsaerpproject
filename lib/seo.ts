import type { Metadata } from "next";
import { absoluteUrl } from "./env";

const SITE_NAME = "Chikitsa ERP";
const TITLE_MAX = 60;
const DESC_MAX = 155;

export type BuildMetadataInput = {
  /** Page name. Rendered as "{title} | Chikitsa ERP" unless `absoluteTitle` is set. */
  title: string;
  description: string;
  /** Site path, e.g. "/pricing". Used for the canonical URL and og:url. */
  path: string;
  absoluteTitle?: boolean;
  /** Absolute or site-relative image URL. Defaults to the route's opengraph-image. */
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
};

function warnLength(kind: string, value: string, max: number) {
  if (process.env.NODE_ENV !== "production" && value.length > max) {
    console.warn(`[seo] ${kind} is ${value.length} chars (max ${max}): "${value}"`);
  }
}

/** The one metadata helper every page uses (spec §8.2). */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  noindex = false,
  type = "website",
}: BuildMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  warnLength("Title", fullTitle, TITLE_MAX);
  warnLength("Description", description, DESC_MAX);

  const url = absoluteUrl(path);
  const images = image ? [{ url: absoluteUrl(image), width: 1200, height: 630 }] : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      locale: "en_IN",
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images && { images }),
    },
  };
}
