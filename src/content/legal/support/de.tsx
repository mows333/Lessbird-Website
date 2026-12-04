import Link from "next/link";
import type { LegalDoc } from "../types";

const supportDe: LegalDoc = {
  updated: "Dezember 2026",
  intro: (
    <p>
      Fragen, Fehler oder Wünsche? Schreib uns an{" "}
      <a href="mailto:hello@dotiy.de">hello@dotiy.de</a> — wir antworten in der
      Regel innerhalb weniger Werktage. Hilfreich sind dabei dein iOS-Gerät, die
      App-Version (steht unten in den Einstellungen) und, wenn möglich, ein
      Screenshot.
    </p>
  ),
  sections: [
    {
      id: "premium",
      title: "Was ist in Molt Premium enthalten?",
      body: (
        <p>
          Beleg-Scan mit KI, unbegrenzt viele Abonnements, ausführliche
          Auswertungen sowie der Export als PDF und CSV. Ohne Premium kannst du
          fünf Abonnements anlegen und Ausgaben von Hand erfassen.
        </p>
      ),
    },
    {
      id: "scan",
      title: "Wie funktioniert der Beleg-Scan?",
      body: (
        <>
          <p>
            Du fotografierst den Beleg, die Texterkennung läuft zunächst direkt
            auf deinem Gerät. Anschließend ordnet eine KI Händler, Betrag, Datum
            und Mehrwertsteuer zu und füllt das Formular vor. Prüf die Werte
            bitte kurz, bevor du speicherst — eine automatische Erkennung kann
            sich irren.
          </p>
          <p>
            Ist der Dienst gerade nicht erreichbar, springt die lokale
            Texterkennung ein. Du bekommst dann weiterhin ein ausgefülltes
            Formular, nur ohne automatische Kategorie.
          </p>
        </>
      ),
    },
    {
      id: "cancel",
      title: "Mein Abo wurde gekündigt — warum habe ich es noch?",
      body: (
        <p>
          Eine Kündigung beendet nur die Verlängerung. Der Zugang bleibt bis zum
          Ende der bereits bezahlten Periode bestehen. In den Einstellungen
          siehst du, wie lange das noch ist.
        </p>
      ),
    },
    {
      id: "lifetime",
      title: "Ich hatte Lessbird PRO als Lifetime-Kauf",
      body: (
        <p>
          Der Zugang bleibt unverändert bestehen: unbegrenzte Abonnements,
          Auswertungen und Export, dauerhaft und ohne weitere Zahlung. Der
          Beleg-Scan mit KI kam später dazu und ist Teil von Molt Premium.
        </p>
      ),
    },
    {
      id: "data",
      title: "Wo liegen meine Daten?",
      body: (
        <p>
          Abonnements, Ausgaben und Einstellungen liegen in einer Datenbank in
          Frankfurt. Belegbilder liegen in deiner privaten iCloud, nicht auf
          unseren Servern. Eine Bankverbindung stellt Molt nicht her — alles
          wird von dir eingetragen oder gescannt. Einzelheiten stehen in der{" "}
          <Link href="/de/legal/privacy">Datenschutzerklärung</Link>.
        </p>
      ),
    },
    {
      id: "export",
      title: "Daten exportieren oder Konto löschen",
      body: (
        <p>
          Einen Export als PDF oder CSV erzeugst du in der App unter Analyse.
          Für die Löschung deines Kontos samt aller Daten schreib uns an{" "}
          <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
        </p>
      ),
    },
    {
      id: "rename",
      title: "Heißt die App nicht Lessbird?",
      body: (
        <p>
          Molt ist derselbe Dienst unter neuem Namen. Deine Daten, dein Konto
          und gekaufte Zugänge bleiben unverändert — du musst nichts tun.
        </p>
      ),
    },
  ],
};

export default supportDe;
