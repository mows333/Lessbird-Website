import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Nutzungsbedingungen — Molt",
  description:
    "Allgemeine Geschäftsbedingungen für die Nutzung der App Molt und von Molt Premium.",
};

export default function Terms() {
  return (
    <LegalPage title="Nutzungsbedingungen" updated="November 2026">
      <Section title="§ 1 Geltungsbereich & Anbieter">
        <p>
          (1) Diese Allgemeinen Geschäftsbedingungen (AGB) regeln das
          Vertragsverhältnis zwischen Mohammad Al Masalmeh (nachfolgend
          „Anbieter") und den Nutzern der App „Molt" (vormals „Lessbird").
        </p>
        <p>
          (2) Mit der Installation und Nutzung der App akzeptieren Sie diese
          Bedingungen. Abweichende Bedingungen des Nutzers werden nicht
          anerkannt, es sei denn, der Anbieter stimmt ihrer Geltung ausdrücklich
          zu.
        </p>
      </Section>

      <Section title="§ 2 Leistungsgegenstand & Funktionsumfang">
        <p>
          (1) „Molt" ist eine Software zur Erfassung und Verwaltung persönlicher
          Fixkosten, Abonnements und Ausgaben. Die App bietet Funktionen zur
          Kostenanalyse, Erinnerungen an Kündigungsfristen, Kategorie-Budgets,
          Export sowie die Synchronisation zwischen Geräten.
        </p>
        <p>
          (2) <strong>Account &amp; Synchronisation.</strong> Um die Daten
          zwischen Geräten zu synchronisieren und dauerhaft zu speichern, ist
          die Erstellung eines Nutzerkontos mittels „Sign in with Apple"
          erforderlich.
        </p>
        <p>
          (3) <strong>Beleg-Scan.</strong> Die App kann Kassenbons und
          Rechnungen auslesen. Dabei werden Belegbild und erkannter Text an die
          Gemini-Schnittstelle von Google übermittelt (Einzelheiten in der
          Datenschutzerklärung). Die erkannten Werte sind{" "}
          <strong>Vorschläge</strong>: Eine automatisierte Erkennung kann
          Händler, Beträge, Datum oder Mehrwertsteuer falsch zuordnen. Der
          Nutzer ist verpflichtet, die übernommenen Werte vor dem Speichern zu
          prüfen.
        </p>
        <p>
          (4) <strong>Drittinhalte.</strong> Die App lädt Logos und Links zu den
          verwalteten Abonnements automatisiert über Schnittstellen Dritter
          (z. B. Clearbit, Google). Der Anbieter übernimmt keine Gewähr für
          Richtigkeit, Aktualität oder Verfügbarkeit dieser externen Inhalte,
          etwa falscher Logos oder veralteter Kündigungslinks.
        </p>
        <p>
          (5) <strong>Verfügbarkeit.</strong> Der Anbieter bemüht sich um eine
          ständige Verfügbarkeit der Cloud-Dienste, kann jedoch Ausfallzeiten
          durch Wartungsarbeiten, Serverstörungen oder Störungen bei
          eingebundenen Drittanbietern nicht ausschließen. Fällt die
          KI-Erkennung aus, bleibt die manuelle Erfassung nutzbar.
        </p>
      </Section>

      <Section title="§ 3 Kosten, In-App-Käufe & Vertragslaufzeit">
        <p>
          (1) <strong>Basisversion.</strong> Die App ist in der Basisversion
          kostenlos. In dieser Version ist der Funktionsumfang eingeschränkt:
          Es können bis zu <strong>fünf Abonnements</strong> angelegt werden,
          erweiterte Auswertungen, Export und der Beleg-Scan stehen nicht zur
          Verfügung.
        </p>
        <p>
          (2) <strong>Molt Premium.</strong> Der erweiterte Funktionsumfang —
          unbegrenzte Abonnements, Beleg-Scan mit KI, Auswertungen und Export —
          kann kostenpflichtig freigeschaltet werden. Der Kauf wird über den
          Apple App Store abgewickelt.
        </p>
        <p>
          (3) <strong>Abonnements.</strong> Bei Abschluss eines Abonnements
          (monatlich oder jährlich) verlängert sich der Vertrag automatisch um
          die jeweilige Laufzeit, wenn er nicht mindestens 24 Stunden vor Ablauf
          der aktuellen Periode in den Apple-ID-Einstellungen gekündigt wird.
          Nach einer Kündigung bleibt der Zugang bis zum Ende der bereits
          bezahlten Periode bestehen.
        </p>
        <p>
          (4) <strong>Frühere Produkte.</strong> Die zuvor angebotenen Produkte
          „Lessbird PRO" mit dreimonatiger Laufzeit sowie der „Lifetime"-Zugang
          werden <strong>nicht mehr zum Kauf angeboten</strong>. Bereits
          erworbene Zugänge bleiben unverändert gültig.
        </p>
        <p>
          (5) <strong>Umfang des Lifetime-Zugangs.</strong> Der „Lifetime"-Kauf
          gewährt zeitlich unbegrenzten Zugriff auf den Funktionsumfang, der zum
          Zeitpunkt des Erwerbs Gegenstand des Angebots war — namentlich
          unbegrenzte Abonnements, erweiterte Auswertungen und Export. Später
          hinzugekommene, eigenständig vergütete Funktionen, insbesondere der
          Beleg-Scan mit künstlicher Intelligenz, sind davon{" "}
          <strong>nicht umfasst</strong> und bleiben Molt Premium vorbehalten.
        </p>
      </Section>

      <Section title="§ 4 Widerrufsbelehrung">
        <p>
          Da der Kauf und Download über den Apple App Store erfolgt, richten
          sich das Widerrufsrecht und die Rückabwicklung ausschließlich nach den
          Bedingungen der Apple Distribution International. Der Anbieter hat
          keinen direkten Zugriff auf Zahlungsdaten und kann Rückerstattungen in
          der Regel nicht selbstständig veranlassen.
        </p>
      </Section>

      <Section title="§ 5 Pflichten des Nutzers">
        <p>
          (1) Der Nutzer ist für die Richtigkeit der eingegebenen und der aus
          einem Beleg übernommenen Daten (Preise, Beträge, Kündigungsdaten)
          selbst verantwortlich.
        </p>
        <p>
          (2) Der Nutzer ist verpflichtet, seine Zugangsdaten (Apple-ID,
          Geräte-Passcode, Biometrie) vor dem Zugriff Dritter zu schützen. Die
          Nutzung der App mittels Face ID oder Touch ID erfolgt auf eigenes
          Risiko des Nutzers.
        </p>
        <p>
          (3) Der Nutzer entscheidet selbst, welche Belege er scannt. Von der
          Übermittlung besonders sensibler Unterlagen ist abzusehen; die
          manuelle Erfassung steht in diesen Fällen zur Verfügung.
        </p>
      </Section>

      <Section title="§ 6 Haftung">
        <p>
          (1) <strong>Keine Finanzberatung.</strong> Die App dient als
          Hilfsmittel zur Übersicht. Die berechneten Summen, Restlaufzeiten und
          Kündigungsfristen beruhen auf den Eingaben des Nutzers. Der Anbieter
          haftet nicht für finanzielle Schäden, die durch verpasste
          Kündigungsfristen, falsche Berechnungen, fehlerhafte Erinnerungen oder
          durch eine unzutreffende automatische Belegerkennung entstehen.
        </p>
        <p>
          (2) Der Anbieter haftet unbeschränkt bei Vorsatz und grober
          Fahrlässigkeit. Bei leichter Fahrlässigkeit haftet der Anbieter nur
          bei Verletzung wesentlicher Vertragspflichten (Kardinalpflichten).
        </p>
        <p>
          (3) <strong>Datenverlust.</strong> Trotz regelmäßiger
          Cloud-Speicherung wird dem Nutzer empfohlen, wichtige Vertragsdaten
          auch außerhalb der App zu dokumentieren.
        </p>
      </Section>

      <Section title="§ 7 Änderungen der AGB & Updates">
        <p>
          (1) Der Anbieter behält sich vor, diese AGB zu ändern, soweit dies aus
          triftigen Gründen (z. B. Gesetzesänderungen, neue App-Funktionen)
          erforderlich ist.
        </p>
        <p>
          (2) Der Anbieter ist berechtigt, den Funktionsumfang der App durch
          Updates zu ändern, zu erweitern oder einzuschränken, sofern dies für
          den Nutzer zumutbar ist. Bereits erworbene Zugänge bleiben in ihrem
          jeweiligen Umfang nach § 3 bestehen.
        </p>
      </Section>

      <Section title="§ 8 Schlussbestimmungen">
        <p>(1) Es gilt das Recht der Bundesrepublik Deutschland.</p>
        <p>
          (2) Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt
          die Wirksamkeit der übrigen Bestimmungen unberührt.
        </p>
      </Section>
    </LegalPage>
  );
}
