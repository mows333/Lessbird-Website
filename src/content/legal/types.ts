import type { ReactNode } from "react";

export type LegalSection = {
  /** Anker für das Inhaltsverzeichnis — in allen Sprachen gleich, damit ein
   *  Link auf #rights beim Sprachwechsel an derselben Stelle landet. */
  id: string;
  title: string;
  body: ReactNode;
};

export type LegalDoc = {
  /** Stand des Textes, bereits in der Sprache der Seite formuliert. */
  updated: string;
  intro?: ReactNode;
  sections: LegalSection[];
};
