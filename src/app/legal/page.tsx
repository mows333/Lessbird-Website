import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Impressum — Molt",
  description: "Anbieterkennzeichnung nach § 5 TMG für die App Molt.",
};

export default function Impressum() {
  return (
    <LegalPage title="Impressum" updated="November 2026">
      <Section title="Angaben gemäß § 5 TMG">
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35
          <br />
          40597 Düsseldorf
          <br />
          Deutschland
        </p>
      </Section>

      <Section title="Kontakt">
        <p>
          Telefon: 0176 70500118
          <br />
          E-Mail: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
        </p>
      </Section>

      <Section title="Tätigkeitsbereich">
        <p>
          Grafik- und Produktdesign, Webdesign, Branding sowie Entwicklung und
          Vertrieb von Software. Molt ist ein Produkt von Dotiy.
        </p>
        <p>
          Kleinunternehmer im Sinne des § 19 UStG — es wird keine Umsatzsteuer
          ausgewiesen.
        </p>
      </Section>

      <Section title="Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV">
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35, 40597 Düsseldorf
        </p>
      </Section>

      <Section title="EU-Streitschlichtung">
        <p>
          Die Europäische Kommission stellt eine Plattform zur
          Online-Streitbeilegung bereit:{" "}
          <a
            href="https://consumer-redress.ec.europa.eu"
            target="_blank"
            rel="noreferrer"
          >
            consumer-redress.ec.europa.eu
          </a>
          . Unsere E-Mail-Adresse finden Sie oben.
        </p>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an
          Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
          teilzunehmen.
        </p>
      </Section>

      <Section title="Haftung für Inhalte und Links">
        <p>
          Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Für die
          Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir
          jedoch keine Gewähr übernehmen. Für die Inhalte verlinkter externer
          Seiten ist stets deren Anbieter verantwortlich.
        </p>
      </Section>
    </LegalPage>
  );
}
