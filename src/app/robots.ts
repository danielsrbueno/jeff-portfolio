import type { MetadataRoute } from "next";
import { getSiteData } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteData();

  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/sobre", "/contato"],
    },
    sitemap: `${site.seo.url}/sitemap.xml`,
  };
}
