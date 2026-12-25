import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/** Allow everything and point crawlers at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `https://${siteConfig.domain}/sitemap.xml`,
    host: `https://${siteConfig.domain}`,
  };
}
