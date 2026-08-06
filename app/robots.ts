import type { MetadataRoute } from "next";

/* ⚠️ TODO: غيّر الدومين لدومينك الفعلي */
const SITE_URL = "https://www.YOUR-DOMAIN.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/thank-you"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
