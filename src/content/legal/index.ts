import type { Locale } from "@/i18n/config";
import type { LegalDoc } from "./types";

/** Alle Rechtstexte, je Dokument und Sprache einzeln nachgeladen. */
const docs = {
  imprint: {
    en: () => import("./imprint/en").then((m) => m.default),
    de: () => import("./imprint/de").then((m) => m.default),
    fr: () => import("./imprint/fr").then((m) => m.default),
    it: () => import("./imprint/it").then((m) => m.default),
  },
  privacy: {
    en: () => import("./privacy/en").then((m) => m.default),
    de: () => import("./privacy/de").then((m) => m.default),
    fr: () => import("./privacy/fr").then((m) => m.default),
    it: () => import("./privacy/it").then((m) => m.default),
  },
  terms: {
    en: () => import("./terms/en").then((m) => m.default),
    de: () => import("./terms/de").then((m) => m.default),
    fr: () => import("./terms/fr").then((m) => m.default),
    it: () => import("./terms/it").then((m) => m.default),
  },
  support: {
    en: () => import("./support/en").then((m) => m.default),
    de: () => import("./support/de").then((m) => m.default),
    fr: () => import("./support/fr").then((m) => m.default),
    it: () => import("./support/it").then((m) => m.default),
  },
} satisfies Record<string, Record<Locale, () => Promise<LegalDoc>>>;

export type LegalKind = keyof typeof docs;

export async function getLegalDoc(
  kind: LegalKind,
  locale: Locale,
): Promise<LegalDoc> {
  return docs[kind][locale]();
}
