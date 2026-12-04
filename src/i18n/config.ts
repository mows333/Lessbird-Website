export const locales = ["en", "de", "fr", "it"] as const;

export type Locale = (typeof locales)[number];

/** Englisch lebt ohne Präfix — die ausgelieferte iOS-App verlinkt fest auf
 *  /legal/privacy und /legal/terms, und diese Pfade dürfen nicht umziehen. */
export const defaultLocale: Locale = "en";

/** Die Sprachen, die unter einem Präfix liegen und daher von
 *  generateStaticParams im [lang]-Segment erzeugt werden. */
export const prefixedLocales = locales.filter(
  (l): l is Exclude<Locale, typeof defaultLocale> => l !== defaultLocale,
);

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Nur die Sprachen, die ein Pfadpräfix tragen. */
export function isPrefixedLocale(value: string): value is Locale {
  return isLocale(value) && value !== defaultLocale;
}

export const SITE_URL = "https://molt.dotiy.de";

/**
 * Baut einen internen Pfad für eine Sprache.
 * `path` ist immer der sprachlose Pfad mit führendem Slash ("/" für die
 * Startseite). Für Englisch bleibt er nackt, sonst wird das Präfix gesetzt.
 */
export function href(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  if (locale === defaultLocale) return clean === "" ? "/" : clean;
  return `/${locale}${clean}`;
}

/** Absolute URL — für canonical, hreflang und die Sitemap. */
export function absoluteUrl(locale: Locale, path: string): string {
  const p = href(locale, path);
  return p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

/** hreflang-Karte über alle vier Sprachen für einen sprachlosen Pfad. */
export function languageAlternates(path: string): Record<string, string> {
  return Object.fromEntries(
    locales.map((l) => [l, absoluteUrl(l, path)]),
  );
}

/** Die sprachlosen Pfade, die es in jeder Sprache gibt. */
export const routes = [
  "/",
  "/legal",
  "/legal/privacy",
  "/legal/terms",
  "/support",
] as const;

export type RoutePath = (typeof routes)[number];
