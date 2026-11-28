import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Support — Molt",
  description:
    "Hilfe zu Molt: Beleg-Scan, Abonnements, Spaces, Premium und Datenexport.",
};

export default function Support() {
  return (
    <LegalPage title="Support" updated="November 2026">
      <p>
        Fragen, Fehler oder Wünsche? Schreib uns an{" "}
        <a href="mailto:hello@dotiy.de">hello@dotiy.de</a> — wir antworten in
        der Regel innerhalb weniger Werktage. Hilfreich sind dabei dein
        iOS-Gerät, die App-Version (steht unten in den Einstellungen) und, wenn
        möglich, ein Screenshot.
      </p>

      <Section title="Was ist in Molt Premium enthalten?">
        <p>
          Beleg-Scan mit KI, unbegrenzt viele Abonnements, ausführliche
          Auswertungen sowie der Export als PDF und CSV. Ohne Premium kannst du
          fünf Abonnements anlegen und Ausgaben von Hand erfassen.
        </p>
      </Section>

      <Section title="Wie funktioniert der Beleg-Scan?">
        <p>
          Du fotografierst den Beleg, die Texterkennung läuft zunächst direkt
          auf deinem Gerät. Anschließend ordnet eine KI Händler, Betrag, Datum
          und Mehrwertsteuer zu und füllt das Formular vor. Prüf die Werte bitte
          kurz, bevor du speicherst — eine automatische Erkennung kann sich
          irren.
        </p>
        <p>
          Ist der Dienst gerade nicht erreichbar, springt die lokale
          Texterkennung ein. Du bekommst dann weiterhin ein ausgefülltes
          Formular, nur ohne automatische Kategorie.
        </p>
      </Section>

      <Section title="Mein Abo wurde gekündigt — warum habe ich es noch?">
        <p>
          Eine Kündigung beendet nur die Verlängerung. Der Zugang bleibt bis zum
          Ende der bereits bezahlten Periode bestehen. In den Einstellungen
          siehst du, wie lange das noch ist.
        </p>
      </Section>

      <Section title="Ich hatte Lessbird PRO als Lifetime-Kauf">
        <p>
          Der Zugang bleibt unverändert bestehen: unbegrenzte Abonnements,
          Auswertungen und Export, dauerhaft und ohne weitere Zahlung. Der
          Beleg-Scan mit KI kam später dazu und ist Teil von Molt Premium.
        </p>
      </Section>

      <Section title="Wo liegen meine Daten?">
        <p>
          Abonnements, Ausgaben und Einstellungen liegen in einer Datenbank in
          Frankfurt. Belegbilder liegen in deiner privaten iCloud, nicht auf
          unseren Servern. Eine Bankverbindung stellt Molt nicht her — alles
          wird von dir eingetragen oder gescannt. Einzelheiten stehen in der{" "}
          <a href="/legal/privacy">Datenschutzerklärung</a>.
        </p>
      </Section>

      <Section title="Daten exportieren oder Konto löschen">
        <p>
          Einen Export als PDF oder CSV erzeugst du in der App unter Analytics.
          Für die Löschung deines Kontos samt aller Daten schreib uns an{" "}
          <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
        </p>
      </Section>

      <Section title="Heißt die App nicht Lessbird?">
        <p>
          Molt ist derselbe Dienst unter neuem Namen. Deine Daten, dein Konto
          und gekaufte Zugänge bleiben unverändert — du musst nichts tun.
        </p>
      </Section>
    </LegalPage>
  );
}
