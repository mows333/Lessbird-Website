import type { MetadataRoute } from "next";
import { absoluteUrl, languageAlternates, locales, routes } from "@/i18n/config";

/** Unter `output: "export"` muss eine Route-Handler-Datei ausdrücklich
 *  statisch sein, sonst bricht der Build ab. */
export const dynamic = "force-static";

/** Jede Seite einmal je Sprache, mit Verweisen auf die anderen Fassungen. */
export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map((path) => ({
      url: absoluteUrl(locale, path),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.6,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
