import type { Metadata } from "next";
import LegalPage, { Section } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Datenschutzerklärung — Molt",
  description:
    "Welche Daten Molt verarbeitet, wo sie gespeichert werden und an welche Dienste sie übermittelt werden.",
};

export default function Privacy() {
  return (
    <LegalPage title="Datenschutz" updated="November 2026">
      <Section title="I. Allgemeine Hinweise">
        <p>
          Wir freuen uns über Ihr Interesse an unserer App „Molt" (vormals
          „Lessbird"). Der Schutz Ihrer persönlichen Daten ist uns ein ernstes
          Anliegen. Wir behandeln Ihre personenbezogenen Daten vertraulich und
          entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser
          Datenschutzerklärung.
        </p>
        <p>
          <strong>Verantwortliche Stelle</strong>
          <br />
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35, 40597 Düsseldorf
          <br />
          E-Mail: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
        </p>
      </Section>

      <Section title="II. Datenerfassung und Nutzung in der App">
        <p>
          <strong>1. Registrierung und Anmeldung („Sign in with Apple")</strong>
          <br />
          Sie melden sich in unserer App mit Ihrer Apple-ID an. Anbieter ist
          Apple Inc., One Apple Park Way, Cupertino, CA 95014, USA. Abhängig von
          Ihren Einstellungen übermittelt Apple uns eine eindeutige,
          app-spezifische Nutzer-ID, Ihre E-Mail-Adresse (oder eine von Apple
          generierte Relay-Adresse) sowie Ihren Namen, sofern Sie diesen
          freigeben. Diese Daten werden genutzt, um Ihr Nutzerkonto zu erstellen
          und Ihre Daten über mehrere Geräte hinweg zu synchronisieren.
          <br />
          Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung).
        </p>
        <p>
          <strong>2. Speicherung von Inhaltsdaten</strong>
          <br />
          Damit die App ihren Zweck erfüllen kann, speichern wir die von Ihnen
          eingegebenen Daten auf unseren Servern. Dazu gehören:
        </p>
        <ul>
          <li>Namen der abonnierten Dienste, Preise und Zahlungszyklen</li>
          <li>
            Ausgaben mit Händler, Betrag, Datum, Kategorie, Mehrwertsteuer,
            Belegnummer und Notizen
          </li>
          <li>Kategorien, Spaces und Kategorie-Budgets</li>
          <li>Erinnerungseinstellungen, Budgets und Währungseinstellungen</li>
        </ul>
        <p>
          Diese Daten sind Ihrer Nutzer-ID zugeordnet und nur für Sie nach Login
          zugänglich. Die Trennung wird auf Datenbankebene durch Row Level
          Security erzwungen.
        </p>
        <p>
          <strong>3. Hosting und Backend (Supabase)</strong>
          <br />
          Wir nutzen für die Speicherung der Daten und die Authentifizierung die
          Dienste von Supabase Inc., 970 Folsom St, San Francisco, CA 94107,
          USA. Die Daten werden physisch auf Servern von Amazon Web Services
          (AWS) in <strong>Frankfurt, Deutschland (eu-central-1)</strong>{" "}
          gespeichert. Dennoch kann ein technischer Support-Zugriff aus den USA
          theoretisch nicht ausgeschlossen werden. Die Datenübermittlung in die
          USA wird auf die Standardvertragsklauseln (SCC) der EU-Kommission
          gestützt.
        </p>
      </Section>

      <Section title="III. Beleg-Scan mit künstlicher Intelligenz">
        <p>
          Molt kann Kassenbons und Rechnungen auslesen. Der Ablauf ist
          zweistufig:
        </p>
        <p>
          <strong>1. Texterkennung auf dem Gerät.</strong> Zunächst liest Apple
          Vision den Text aus dem Foto — ausschließlich lokal auf Ihrem Gerät.
          Diese Verarbeitung verlässt das Gerät nicht.
        </p>
        <p>
          <strong>2. Zuordnung durch die Gemini-API.</strong> Anschließend
          werden <strong>das Belegbild und der erkannte Text</strong> an unsere
          Serverfunktion bei Supabase (Frankfurt) und von dort an die
          Gemini-Schnittstelle von Google übermittelt, damit Händler, Betrag,
          Datum und Mehrwertsteuersatz einander zugeordnet werden können.
          Anbieter ist Google Ireland Limited, Gordon House, Barrow Street,
          Dublin 4, Irland; die Verarbeitung kann dabei auch außerhalb der EU
          erfolgen.
        </p>
        <p>
          Wir speichern die übermittelten Belegbilder nicht auf unseren Servern.
          Gespeichert wird lediglich die Anzahl Ihrer Anfragen pro Tag, um ein
          Nutzungslimit durchzusetzen.
        </p>
        <p>
          <strong>Hinweis:</strong> Belege können sensible Angaben enthalten.
          Der Scan ist freiwillig — Ausgaben lassen sich jederzeit vollständig
          von Hand erfassen. Dann findet keine Übermittlung an Google statt.
          <br />
          Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO, da der Scan eine von
          Ihnen angeforderte Funktion des kostenpflichtigen Leistungsumfangs
          ist.
        </p>
      </Section>

      <Section title="IV. Belegbilder in iCloud">
        <p>
          Fotografierte Belege werden in Ihrer <strong>privaten
          iCloud-Datenbank (Apple CloudKit)</strong> abgelegt und zusätzlich
          lokal auf dem Gerät zwischengespeichert. Sie liegen damit in Ihrem
          eigenen Apple-Konto und nicht auf unseren Servern. Ohne
          iCloud-Anmeldung verbleiben die Bilder ausschließlich lokal auf Ihrem
          Gerät.
        </p>
      </Section>

      <Section title="V. Einbindung von Diensten und Inhalten Dritter">
        <p>
          Damit die App komfortabel nutzbar ist (automatische Logos, Links,
          Kategorievorschläge), greifen wir auf externe Schnittstellen zu. Dabei
          wird technisch bedingt Ihre IP-Adresse an den jeweiligen Anbieter
          übertragen.
        </p>
        <p>
          <strong>1. Clearbit (Logo-Suche &amp; Autocomplete)</strong>
          <br />
          Um automatisch passende Logos und Webseiten-Links anzuzeigen, nutzen
          wir die API von Clearbit (ein Dienst der HubSpot, Inc., 25 First
          Street, 2nd Floor, Cambridge, MA 02141, USA). Übermittelt werden der
          Suchbegriff (z. B. „Netflix") und Ihre IP-Adresse.
          <br />
          Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
          einer benutzerfreundlichen Darstellung).
        </p>
        <p>
          <strong>2. Google-Dienste (Favicon, Suche, Gemini)</strong>
          <br />
          Zum Laden von Logos, zum Erzeugen von Kündigungs-Suchlinks sowie zur
          Ermittlung der passenden Domain nutzen wir Dienste von Google Ireland
          Limited, Gordon House, Barrow Street, Dublin 4, Irland. Übermittelt
          werden dabei der jeweilige Name beziehungsweise die Domain sowie Ihre
          IP-Adresse — keine Beträge und keine Kontodaten.
          <br />
          Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
          der Funktionalität).
        </p>
      </Section>

      <Section title="VI. Lokale Funktionen auf Ihrem Gerät">
        <p>
          <strong>1. Face ID / Touch ID</strong>
          <br />
          Sie können die App optional biometrisch schützen. Die
          Authentifizierung erfolgt ausschließlich lokal über die
          LocalAuthentication-Schnittstelle von Apple. Wir haben zu keinem
          Zeitpunkt Zugriff auf Ihre biometrischen Daten; die App erhält vom
          Betriebssystem lediglich die Information, ob die Verifizierung
          erfolgreich war.
        </p>
        <p>
          <strong>2. Benachrichtigungen</strong>
          <br />
          Die App sendet lokale Erinnerungen für fällige Zahlungen. Diese werden
          lokal auf Ihrem Gerät generiert und geplant. Es werden keine Daten an
          externe Push-Server übermittelt.
        </p>
      </Section>

      <Section title="VII. In-App-Käufe (App Store)">
        <p>
          Wenn Sie „Molt Premium" erwerben, erfolgt die Zahlungsabwicklung
          vollständig über den Apple App Store. Wir erhalten von Apple lediglich
          die Information, welches Produkt aktiv ist und wann es endet, um die
          Funktionen freizuschalten. Wir haben keinen Zugriff auf Ihre
          Kreditkartendaten oder Bankverbindungen.
        </p>
      </Section>

      <Section title="VIII. Ihre Rechte">
        <p>Sie haben gemäß DSGVO folgende Rechte:</p>
        <ul>
          <li>
            <strong>Auskunft</strong> über Ihre von uns verarbeiteten
            personenbezogenen Daten
          </li>
          <li>
            <strong>Berichtigung</strong> unrichtiger oder Vervollständigung
            Ihrer gespeicherten Daten
          </li>
          <li>
            <strong>Löschung</strong> Ihres Kontos und aller zugehörigen Daten
          </li>
          <li>
            <strong>Einschränkung</strong> der Verarbeitung,{" "}
            <strong>Datenübertragbarkeit</strong> und{" "}
            <strong>Widerspruch</strong> (Art. 18, 20, 21 DSGVO)
          </li>
          <li>
            <strong>Widerruf</strong> einmal erteilter Einwilligungen
          </li>
          <li>
            <strong>Beschwerde</strong> bei einer
            Datenschutz-Aufsichtsbehörde
          </li>
        </ul>
        <p>
          Einen Export Ihrer Daten als PDF oder CSV erzeugen Sie direkt in der
          App. Für Datenschutzanfragen und für die Löschung Ihres Kontos wenden
          Sie sich bitte an{" "}
          <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
        </p>
      </Section>

      <Section title="IX. Diese Website">
        <p>
          Die Website wird über Cloudflare ausgeliefert; dabei fallen
          Server-Logfiles an. Für die Einwilligung zu optionalen Diensten setzen
          wir Cookiebot ein. Ihre Einstellungen können Sie jederzeit über den
          Link im Fußbereich ändern.
        </p>
      </Section>
    </LegalPage>
  );
}
