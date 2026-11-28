import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/env";

/**
 * Phase 1: static routes only. Phases 3–5 add CMS documents (modules, posts…)
 * with `lastModified` from Sanity's _updatedAt.
 */
const STATIC_ROUTES = [{ path: "/", priority: 1 }];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((r) => ({
    url: absoluteUrl(r.path),
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
