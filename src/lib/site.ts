export const APP_STORE_URL = "https://apps.apple.com/de/app/id6756632556";
export const CONTACT_EMAIL = "hello@dotiy.de";

/** Pfad zu einem App-Screenshot in der passenden Sprache. */
export function shot(locale: string, name: string): string {
  return `/shots/${locale}/${name}.webp`;
}

/** Die Screenshots sind alle 660 × 1434 (halbe App-Store-Größe). */
export const SHOT_WIDTH = 660;
export const SHOT_HEIGHT = 1434;
