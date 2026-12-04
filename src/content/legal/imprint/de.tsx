import type { LegalDoc } from "../types";

const imprintDe: LegalDoc = {
  updated: "Dezember 2026",
  sections: [
    {
      id: "provider",
      title: "Angaben gemäß § 5 TMG",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35
          <br />
          40597 Düsseldorf
          <br />
          Deutschland
        </p>
      ),
    },
    {
      id: "contact",
      title: "Kontakt",
      body: (
        <p>
          Telefon: 0176 70500118
          <br />
          E-Mail: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
        </p>
      ),
    },
    {
      id: "scope",
      title: "Tätigkeitsbereich",
      body: (
        <>
          <p>
            Grafik- und Produktdesign, Webdesign, Branding sowie Entwicklung und
            Vertrieb von Software. Molt ist ein Produkt von Dotiy.
          </p>
          <p>
            Kleinunternehmer im Sinne des § 19 UStG — es wird keine
            Umsatzsteuer ausgewiesen.
          </p>
        </>
      ),
    },
    {
      id: "responsible",
      title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35, 40597 Düsseldorf
        </p>
      ),
    },
    {
      id: "dispute",
      title: "EU-Streitschlichtung",
      body: (
        <>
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
        </>
      ),
    },
    {
      id: "liability",
      title: "Haftung für Inhalte und Links",
      body: (
        <p>
          Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Für die
          Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir
          jedoch keine Gewähr übernehmen. Für die Inhalte verlinkter externer
          Seiten ist stets deren Anbieter verantwortlich.
        </p>
      ),
    },
  ],
};

export default imprintDe;
