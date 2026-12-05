import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Mirrors the robots meta tag: closed to crawlers unless indexing is enabled. */
export default function robots(): MetadataRoute.Robots {
  return siteConfig.allowIndexing
    ? { rules: { userAgent: "*", allow: "/" } }
    : { rules: { userAgent: "*", disallow: "/" } };
}
