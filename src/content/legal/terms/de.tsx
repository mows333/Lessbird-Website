import type { LegalDoc } from "../types";

const termsDe: LegalDoc = {
  updated: "Dezember 2026",
  sections: [
    {
      id: "scope",
      title: "§ 1 Geltungsbereich & Anbieter",
      body: (
        <>
          <p>
            (1) Diese Allgemeinen Geschäftsbedingungen (AGB) regeln das
            Vertragsverhältnis zwischen Mohammad Al Masalmeh (nachfolgend
            „Anbieter“) und den Nutzern der App „Molt“ (vormals „Lessbird“).
          </p>
          <p>
            (2) Mit der Installation und Nutzung der App akzeptieren Sie diese
            Bedingungen. Abweichende Bedingungen des Nutzers werden nicht
            anerkannt, es sei denn, der Anbieter stimmt ihrer Geltung
            ausdrücklich zu.
          </p>
        </>
      ),
    },
    {
      id: "service",
      title: "§ 2 Leistungsgegenstand & Funktionsumfang",
      body: (
        <>
          <p>
            (1) „Molt“ ist eine Software zur Erfassung und Verwaltung
            persönlicher Fixkosten, Abonnements und Ausgaben. Die App bietet
            Funktionen zur Kostenanalyse, Erinnerungen an Kündigungsfristen,
            Kategorie-Budgets, Export sowie die Synchronisation zwischen
            Geräten.
          </p>
          <p>
            (2) <strong>Account &amp; Synchronisation.</strong> Um die Daten
            zwischen Geräten zu synchronisieren und dauerhaft zu speichern, ist
            die Erstellung eines Nutzerkontos mittels „Sign in with Apple“
            erforderlich.
          </p>
          <p>
            (3) <strong>Beleg-Scan.</strong> Die App kann Kassenbons und
            Rechnungen auslesen. Dabei werden Belegbild und erkannter Text an
            die Gemini-Schnittstelle von Google übermittelt (Einzelheiten in der
            Datenschutzerklärung). Die erkannten Werte sind{" "}
            <strong>Vorschläge</strong>: Eine automatisierte Erkennung kann
            Händler, Beträge, Datum oder Mehrwertsteuer falsch zuordnen. Der
            Nutzer ist verpflichtet, die übernommenen Werte vor dem Speichern zu
            prüfen.
          </p>
          <p>
            (4) <strong>Drittinhalte.</strong> Die App lädt Logos und Links zu
            den verwalteten Abonnements automatisiert über Schnittstellen
            Dritter (z. B. Clearbit, Google). Der Anbieter übernimmt keine
            Gewähr für Richtigkeit, Aktualität oder Verfügbarkeit dieser
            externen Inhalte, etwa falscher Logos oder veralteter
            Kündigungslinks.
          </p>
          <p>
            (5) <strong>Verfügbarkeit.</strong> Der Anbieter bemüht sich um eine
            ständige Verfügbarkeit der Cloud-Dienste, kann jedoch Ausfallzeiten
            durch Wartungsarbeiten, Serverstörungen oder Störungen bei
            eingebundenen Drittanbietern nicht ausschließen. Fällt die
            KI-Erkennung aus, bleibt die manuelle Erfassung nutzbar.
          </p>
        </>
      ),
    },
    {
      id: "licence",
      title: "§ 3 Nutzungsrechte",
      body: (
        <>
          <p>
            (1) Der Anbieter räumt dem Nutzer für die Dauer des
            Vertragsverhältnisses ein einfaches, nicht ausschließliches, nicht
            übertragbares und nicht unterlizenzierbares Recht ein, die App auf
            den von ihm genutzten Geräten zu privaten Zwecken zu nutzen. Eine
            Nutzung im eigenen Gewerbe zur Verwaltung der eigenen Kosten bleibt
            zulässig.
          </p>
          <p>
            (2) Alle Rechte an der App, ihrem Quellcode, ihrer Gestaltung, den
            Marken und den Inhalten verbleiben beim Anbieter oder den jeweiligen
            Rechteinhabern. Es werden keine darüber hinausgehenden Rechte
            eingeräumt.
          </p>
          <p>
            (3) Der Nutzer wird die App nicht zurückentwickeln, dekompilieren
            oder disassemblieren, soweit dies nicht durch zwingendes Recht
            (insbesondere §§ 69d, 69e UrhG) gestattet ist. Vervielfältigung,
            Vermietung, Verleih und Weitergabe an Dritte sind untersagt.
          </p>
        </>
      ),
    },
    {
      id: "prohibited",
      title: "§ 4 Verbotene Nutzung",
      body: (
        <>
          <p>Dem Nutzer ist insbesondere untersagt:</p>
          <ul>
            <li>
              der automatisierte Zugriff auf die Dienste des Anbieters, etwa
              durch Skripte, Bots oder Scraper, sowie jede Nutzung, die über den
              bestimmungsgemäßen Gebrauch hinausgeht;
            </li>
            <li>
              das Umgehen technischer Beschränkungen, insbesondere der Grenzen
              der Basisversion und der Nutzungslimits des Beleg-Scans;
            </li>
            <li>
              das Einstellen rechtswidriger, beleidigender oder fremde Rechte
              verletzender Inhalte, auch in frei beschreibbaren Feldern wie
              Notizen;
            </li>
            <li>
              Handlungen, die die Verfügbarkeit, Sicherheit oder Integrität der
              Dienste beeinträchtigen, sowie der Versuch, auf Daten anderer
              Nutzer zuzugreifen.
            </li>
          </ul>
          <p>
            Bei einem erheblichen oder wiederholten Verstoß kann der Anbieter
            den Zugang nach § 8 beschränken oder beenden.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "§ 5 Kosten, In-App-Käufe & Vertragslaufzeit",
      body: (
        <>
          <p>
            (1) <strong>Basisversion.</strong> Die App ist in der Basisversion
            kostenlos. In dieser Version ist der Funktionsumfang eingeschränkt:
            Es können bis zu <strong>fünf Abonnements</strong> angelegt werden,
            erweiterte Auswertungen, Export und der Beleg-Scan stehen nicht zur
            Verfügung.
          </p>
          <p>
            (2) <strong>Molt Premium.</strong> Der erweiterte Funktionsumfang —
            unbegrenzte Abonnements, Beleg-Scan mit KI, Auswertungen und Export
            — kann kostenpflichtig freigeschaltet werden. Der Kauf wird über den
            Apple App Store abgewickelt.
          </p>
          <p>
            (3) <strong>Abonnements.</strong> Bei Abschluss eines Abonnements
            (monatlich oder jährlich) verlängert sich der Vertrag automatisch um
            die jeweilige Laufzeit, wenn er nicht mindestens 24 Stunden vor
            Ablauf der aktuellen Periode in den Apple-ID-Einstellungen gekündigt
            wird. Nach einer Kündigung bleibt der Zugang bis zum Ende der
            bereits bezahlten Periode bestehen.
          </p>
          <p>
            (4) <strong>Frühere Produkte.</strong> Die zuvor angebotenen
            Produkte „Lessbird PRO“ mit dreimonatiger Laufzeit sowie der
            „Lifetime“-Zugang werden{" "}
            <strong>nicht mehr zum Kauf angeboten</strong>. Bereits erworbene
            Zugänge bleiben unverändert gültig.
          </p>
          <p>
            (5) <strong>Umfang des Lifetime-Zugangs.</strong> Der
            „Lifetime“-Kauf gewährt zeitlich unbegrenzten Zugriff auf den
            Funktionsumfang, der zum Zeitpunkt des Erwerbs Gegenstand des
            Angebots war — namentlich unbegrenzte Abonnements, erweiterte
            Auswertungen und Export. Später hinzugekommene, eigenständig
            vergütete Funktionen, insbesondere der Beleg-Scan mit künstlicher
            Intelligenz, sind davon <strong>nicht umfasst</strong> und bleiben
            Molt Premium vorbehalten.
          </p>
        </>
      ),
    },
    {
      id: "withdrawal",
      title: "§ 6 Widerrufsbelehrung",
      body: (
        <p>
          Da der Kauf und Download über den Apple App Store erfolgt, richten
          sich das Widerrufsrecht und die Rückabwicklung ausschließlich nach den
          Bedingungen der Apple Distribution International. Der Anbieter hat
          keinen direkten Zugriff auf Zahlungsdaten und kann Rückerstattungen in
          der Regel nicht selbstständig veranlassen. Eine Rückerstattung
          beantragen Sie über die Apple-Supportseite zu Ihren Einkäufen.
        </p>
      ),
    },
    {
      id: "duties",
      title: "§ 7 Pflichten des Nutzers",
      body: (
        <>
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
        </>
      ),
    },
    {
      id: "account",
      title: "§ 8 Konto, Laufzeit und Beendigung",
      body: (
        <>
          <p>
            (1) Das Nutzungsverhältnis über die Basisversion läuft auf
            unbestimmte Zeit und kann vom Nutzer jederzeit ohne Einhaltung einer
            Frist beendet werden, indem er die Löschung seines Kontos verlangt
            oder die App deinstalliert. Die Löschung des Kontos ist über{" "}
            <a href="mailto:hello@dotiy.de">hello@dotiy.de</a> möglich.
          </p>
          <p>
            (2) Der Anbieter kann das Nutzungsverhältnis mit einer Frist von 30
            Tagen zum Monatsende in Textform kündigen, etwa wenn der Dienst
            eingestellt wird. Das Recht zur außerordentlichen Kündigung aus
            wichtigem Grund — insbesondere bei einem erheblichen Verstoß gegen §
            4 — bleibt unberührt.
          </p>
          <p>
            (3) Mit Beendigung werden das Konto und die zugehörigen Daten
            gelöscht. Dem Nutzer wird empfohlen, zuvor einen Export als PDF oder
            CSV zu erzeugen. Endet das Nutzungsverhältnis durch eine Kündigung
            des Anbieters, die der Nutzer nicht zu vertreten hat, erstattet der
            Anbieter den auf die nicht genutzte Restlaufzeit entfallenden Anteil
            eines bereits gezahlten Entgelts, soweit die Abwicklung über den App
            Store dies zulässt.
          </p>
        </>
      ),
    },
    {
      id: "minors",
      title: "§ 9 Mindestalter",
      body: (
        <p>
          Die Nutzung der App setzt ein Mindestalter von 16 Jahren voraus.
          Minderjährige dürfen die App nur mit Einwilligung der
          Sorgeberechtigten nutzen; kostenpflichtige Funktionen dürfen sie nur
          mit deren Zustimmung erwerben.
        </p>
      ),
    },
    {
      id: "liability",
      title: "§ 10 Haftung",
      body: (
        <>
          <p>
            (1) <strong>Keine Finanzberatung.</strong> Die App dient als
            Hilfsmittel zur Übersicht. Die berechneten Summen, Restlaufzeiten
            und Kündigungsfristen beruhen auf den Eingaben des Nutzers. Der
            Anbieter haftet nicht für finanzielle Schäden, die durch verpasste
            Kündigungsfristen, falsche Berechnungen, fehlerhafte Erinnerungen
            oder durch eine unzutreffende automatische Belegerkennung entstehen.
          </p>
          <p>
            (2) Der Anbieter haftet unbeschränkt bei Vorsatz und grober
            Fahrlässigkeit. Bei leichter Fahrlässigkeit haftet der Anbieter nur
            bei Verletzung wesentlicher Vertragspflichten (Kardinalpflichten),
            und zwar begrenzt auf den vertragstypischen, vorhersehbaren Schaden.
          </p>
          <p>
            (3) Die Haftung nach dem Produkthaftungsgesetz sowie für Schäden aus
            der Verletzung des Lebens, des Körpers oder der Gesundheit bleibt
            unberührt.
          </p>
          <p>
            (4) <strong>Datenverlust.</strong> Trotz regelmäßiger
            Cloud-Speicherung wird dem Nutzer empfohlen, wichtige Vertragsdaten
            auch außerhalb der App zu dokumentieren.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "§ 11 Änderungen der AGB & Updates",
      body: (
        <>
          <p>
            (1) Der Anbieter behält sich vor, diese AGB zu ändern, soweit dies
            aus triftigen Gründen (z. B. Gesetzesänderungen, neue
            App-Funktionen) erforderlich ist. Über eine Änderung wird der Nutzer
            in Textform oder in der App informiert; widerspricht er nicht
            innerhalb von sechs Wochen, gilt die Änderung als angenommen.
            Hierauf wird in der Mitteilung gesondert hingewiesen.
          </p>
          <p>
            (2) Der Anbieter ist berechtigt, den Funktionsumfang der App durch
            Updates zu ändern, zu erweitern oder einzuschränken, sofern dies für
            den Nutzer zumutbar ist. Bereits erworbene Zugänge bleiben in ihrem
            jeweiligen Umfang nach § 5 bestehen.
          </p>
        </>
      ),
    },
    {
      id: "final",
      title: "§ 12 Schlussbestimmungen",
      body: (
        <>
          <p>
            (1) Es gilt das Recht der Bundesrepublik Deutschland unter
            Ausschluss des UN-Kaufrechts. Zwingende Verbraucherschutzvorschriften
            des Staates, in dem der Nutzer seinen gewöhnlichen Aufenthalt hat,
            bleiben unberührt.
          </p>
          <p>
            (2) Ist der Nutzer Kaufmann, juristische Person des öffentlichen
            Rechts oder öffentlich-rechtliches Sondervermögen, ist
            Gerichtsstand Düsseldorf. Gegenüber Verbrauchern gelten die
            gesetzlichen Gerichtsstände.
          </p>
          <p>
            (3) <strong>Verbraucherstreitbeilegung.</strong> Der Anbieter ist
            nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren
            vor einer Verbraucherschlichtungsstelle teilzunehmen. Die Plattform
            der Europäischen Kommission zur Online-Streitbeilegung ist im
            Impressum verlinkt.
          </p>
          <p>
            (4) Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt
            die Wirksamkeit der übrigen Bestimmungen unberührt.
          </p>
        </>
      ),
    },
  ],
};

export default termsDe;
