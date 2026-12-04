import type { MetadataRoute } from "next";
import { SITE_URL } from "@/i18n/config";

/** Unter `output: "export"` muss eine Route-Handler-Datei ausdrücklich
 *  statisch sein, sonst bricht der Build ab. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
