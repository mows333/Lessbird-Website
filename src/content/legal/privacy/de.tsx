import type { LegalDoc } from "../types";

const privacyDe: LegalDoc = {
  updated: "Dezember 2026",
  sections: [
    {
      id: "general",
      title: "I. Allgemeine Hinweise und verantwortliche Stelle",
      body: (
        <>
          <p>
            Wir freuen uns über Ihr Interesse an unserer App „Molt“ (vormals
            „Lessbird“). Der Schutz Ihrer persönlichen Daten ist uns ein
            ernstes Anliegen. Wir behandeln Ihre personenbezogenen Daten
            vertraulich und entsprechend der gesetzlichen
            Datenschutzvorschriften sowie dieser Datenschutzerklärung.
          </p>
          <p>
            <strong>Verantwortliche Stelle</strong>
            <br />
            Mohammad Al Masalmeh
            <br />
            Capitostraße 35, 40597 Düsseldorf, Deutschland
            <br />
            E-Mail: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
          </p>
          <p>
            Ein Datenschutzbeauftragter ist gesetzlich nicht zu benennen.
            Anfragen zum Datenschutz richten Sie bitte unmittelbar an die oben
            genannte Adresse.
          </p>
        </>
      ),
    },
    {
      id: "app-data",
      title: "II. Datenerfassung und Nutzung in der App",
      body: (
        <>
          <p>
            <strong>1. Registrierung und Anmeldung („Sign in with Apple“)</strong>
            <br />
            Sie melden sich in unserer App mit Ihrer Apple-ID an. Anbieter ist
            Apple Inc., One Apple Park Way, Cupertino, CA 95014, USA. Abhängig
            von Ihren Einstellungen übermittelt Apple uns eine eindeutige,
            app-spezifische Nutzer-ID, Ihre E-Mail-Adresse (oder eine von Apple
            generierte Relay-Adresse) sowie Ihren Namen, sofern Sie diesen
            freigeben. Diese Daten werden genutzt, um Ihr Nutzerkonto zu
            erstellen und Ihre Daten über mehrere Geräte hinweg zu
            synchronisieren.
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
            Diese Daten sind Ihrer Nutzer-ID zugeordnet und nur für Sie nach
            Login zugänglich. Die Trennung wird auf Datenbankebene durch Row
            Level Security erzwungen.
          </p>
          <p>
            <strong>3. Hosting und Backend (Supabase)</strong>
            <br />
            Wir nutzen für die Speicherung der Daten und die Authentifizierung
            die Dienste von Supabase Inc., 970 Folsom St, San Francisco, CA
            94107, USA. Die Daten werden physisch auf Servern von Amazon Web
            Services (AWS) in{" "}
            <strong>Frankfurt, Deutschland (eu-central-1)</strong> gespeichert.
            Dennoch kann ein technischer Support-Zugriff aus den USA theoretisch
            nicht ausgeschlossen werden. Die Datenübermittlung in die USA wird
            auf die Standardvertragsklauseln (SCC) der EU-Kommission gestützt.
          </p>
        </>
      ),
    },
    {
      id: "scan",
      title: "III. Beleg-Scan mit künstlicher Intelligenz",
      body: (
        <>
          <p>
            Molt kann Kassenbons und Rechnungen auslesen. Der Ablauf ist
            zweistufig:
          </p>
          <p>
            <strong>1. Texterkennung auf dem Gerät.</strong> Zunächst liest
            Apple Vision den Text aus dem Foto — ausschließlich lokal auf Ihrem
            Gerät. Diese Verarbeitung verlässt das Gerät nicht.
          </p>
          <p>
            <strong>2. Zuordnung durch die Gemini-API.</strong> Anschließend
            werden <strong>das Belegbild und der erkannte Text</strong> an
            unsere Serverfunktion bei Supabase (Frankfurt) und von dort an die
            Gemini-Schnittstelle von Google übermittelt, damit Händler, Betrag,
            Datum und Mehrwertsteuersatz einander zugeordnet werden können.
            Anbieter ist Google Ireland Limited, Gordon House, Barrow Street,
            Dublin 4, Irland; die Verarbeitung kann dabei auch außerhalb der EU
            erfolgen.
          </p>
          <p>
            Wir speichern die übermittelten Belegbilder nicht auf unseren
            Servern. Gespeichert wird lediglich die Anzahl Ihrer Anfragen pro
            Tag, um ein Nutzungslimit durchzusetzen.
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
        </>
      ),
    },
    {
      id: "icloud",
      title: "IV. Belegbilder in iCloud",
      body: (
        <p>
          Fotografierte Belege werden in Ihrer{" "}
          <strong>privaten iCloud-Datenbank (Apple CloudKit)</strong> abgelegt
          und zusätzlich lokal auf dem Gerät zwischengespeichert. Sie liegen
          damit in Ihrem eigenen Apple-Konto und nicht auf unseren Servern. Ohne
          iCloud-Anmeldung verbleiben die Bilder ausschließlich lokal auf Ihrem
          Gerät. Für die Verarbeitung in iCloud gilt die Datenschutzerklärung
          von Apple; wir haben auf diesen Speicher keinen Zugriff.
        </p>
      ),
    },
    {
      id: "third-parties",
      title: "V. Einbindung von Diensten und Inhalten Dritter",
      body: (
        <>
          <p>
            Damit die App komfortabel nutzbar ist (automatische Logos, Links,
            Kategorievorschläge), greifen wir auf externe Schnittstellen zu.
            Dabei wird technisch bedingt Ihre IP-Adresse an den jeweiligen
            Anbieter übertragen.
          </p>
          <p>
            <strong>1. Clearbit (Logo-Suche &amp; Autocomplete)</strong>
            <br />
            Um automatisch passende Logos und Webseiten-Links anzuzeigen, nutzen
            wir die API von Clearbit (ein Dienst der HubSpot, Inc., 25 First
            Street, 2nd Floor, Cambridge, MA 02141, USA). Übermittelt werden der
            Suchbegriff (z. B. „Netflix“) und Ihre IP-Adresse.
            <br />
            Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
            an einer benutzerfreundlichen Darstellung).
          </p>
          <p>
            <strong>2. Google-Dienste (Favicon, Suche, Gemini)</strong>
            <br />
            Zum Laden von Logos, zum Erzeugen von Kündigungs-Suchlinks sowie zur
            Ermittlung der passenden Domain nutzen wir Dienste von Google
            Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland.
            Übermittelt werden dabei der jeweilige Name beziehungsweise die
            Domain sowie Ihre IP-Adresse — keine Beträge und keine Kontodaten.
            <br />
            Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
            an der Funktionalität).
          </p>
        </>
      ),
    },
    {
      id: "device",
      title: "VI. Lokale Funktionen auf Ihrem Gerät",
      body: (
        <>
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
            Die App sendet lokale Erinnerungen für fällige Zahlungen. Diese
            werden lokal auf Ihrem Gerät generiert und geplant. Es werden keine
            Daten an externe Push-Server übermittelt.
          </p>
        </>
      ),
    },
    {
      id: "purchases",
      title: "VII. In-App-Käufe (App Store)",
      body: (
        <p>
          Wenn Sie „Molt Premium“ erwerben, erfolgt die Zahlungsabwicklung
          vollständig über den Apple App Store. Wir erhalten von Apple lediglich
          die Information, welches Produkt aktiv ist und wann es endet, um die
          Funktionen freizuschalten. Wir haben keinen Zugriff auf Ihre
          Kreditkartendaten oder Bankverbindungen.
        </p>
      ),
    },
    {
      id: "recipients",
      title: "VIII. Übersicht der Empfänger",
      body: (
        <>
          <p>
            Die folgenden Dienstleister können im Rahmen der oben beschriebenen
            Funktionen personenbezogene Daten erhalten:
          </p>
          <dl>
            <div>
              <dt>Supabase Inc. (USA), Server in Frankfurt</dt>
              <dd>
                Datenbank und Anmeldung. Auftragsverarbeitung, Übermittlung in
                die USA auf Grundlage der Standardvertragsklauseln.
              </dd>
            </div>
            <div>
              <dt>Google Ireland Limited (Irland)</dt>
              <dd>
                Gemini für den Beleg-Scan, Favicon- und Suchdienste für Logos
                und Kündigungslinks. Verarbeitung auch außerhalb der EU möglich.
              </dd>
            </div>
            <div>
              <dt>HubSpot, Inc. / Clearbit (USA)</dt>
              <dd>Logo- und Domainsuche beim Anlegen eines Vertrags.</dd>
            </div>
            <div>
              <dt>Apple Inc. (USA) und Apple Distribution International (Irland)</dt>
              <dd>
                Anmeldung mit Apple, iCloud-Speicher für Belegbilder, Abwicklung
                der In-App-Käufe.
              </dd>
            </div>
            <div>
              <dt>Cloudflare, Inc. (USA)</dt>
              <dd>Auslieferung dieser Website.</dd>
            </div>
            <div>
              <dt>Usercentrics A/S (Dänemark), „Cookiebot“</dt>
              <dd>Einwilligungsverwaltung auf dieser Website.</dd>
            </div>
          </dl>
          <p>
            Darüber hinaus geben wir Ihre Daten nicht weiter. Ein Verkauf von
            Daten findet nicht statt.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "IX. Speicherdauer",
      body: (
        <>
          <p>
            Wir speichern personenbezogene Daten nur so lange, wie es für den
            jeweiligen Zweck erforderlich ist:
          </p>
          <ul>
            <li>
              <strong>Konto- und Inhaltsdaten</strong> (Verträge, Ausgaben,
              Kategorien, Budgets, Einstellungen): bis Sie Ihr Konto löschen
              oder die Löschung bei uns anfordern. Nach der Löschung werden die
              Daten unverzüglich und spätestens innerhalb von 30 Tagen
              vollständig entfernt.
            </li>
            <li>
              <strong>Zähler der Scan-Anfragen</strong>: längstens 30 Tage, da
              er nur das tägliche Nutzungslimit durchsetzt.
            </li>
            <li>
              <strong>Belegbilder</strong>: ausschließlich in Ihrer eigenen
              iCloud und lokal auf Ihrem Gerät — die Dauer bestimmen damit Sie
              selbst.
            </li>
            <li>
              <strong>Server-Logfiles dieser Website</strong>: in der Regel
              wenige Tage, danach werden sie automatisch gelöscht oder
              anonymisiert.
            </li>
            <li>
              <strong>E-Mail-Korrespondenz</strong>: bis die Anfrage
              abschließend bearbeitet ist, anschließend bis zum Ablauf etwaiger
              gesetzlicher Aufbewahrungsfristen.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "automated",
      title: "X. Keine automatisierte Entscheidungsfindung",
      body: (
        <p>
          Eine automatisierte Entscheidungsfindung einschließlich Profiling im
          Sinne des Art. 22 DSGVO findet nicht statt. Die Belegerkennung schlägt
          Werte lediglich vor; ob sie übernommen werden, entscheiden Sie. Es
          werden keine Bonitäts-, Scoring- oder Werbeprofile gebildet.
        </p>
      ),
    },
    {
      id: "minors",
      title: "XI. Minderjährige",
      body: (
        <p>
          Die App richtet sich nicht an Kinder. Sie sollte nur von Personen ab
          16 Jahren genutzt werden. Wir erheben nicht wissentlich Daten von
          Kindern unter 16 Jahren. Erlangen wir Kenntnis davon, dass ein Konto
          ohne die erforderliche Einwilligung der Sorgeberechtigten angelegt
          wurde, löschen wir es samt der zugehörigen Daten.
        </p>
      ),
    },
    {
      id: "rights",
      title: "XII. Ihre Rechte",
      body: (
        <>
          <p>Sie haben gemäß DSGVO folgende Rechte:</p>
          <ul>
            <li>
              <strong>Auskunft</strong> über Ihre von uns verarbeiteten
              personenbezogenen Daten (Art. 15 DSGVO)
            </li>
            <li>
              <strong>Berichtigung</strong> unrichtiger oder Vervollständigung
              Ihrer gespeicherten Daten (Art. 16 DSGVO)
            </li>
            <li>
              <strong>Löschung</strong> Ihres Kontos und aller zugehörigen Daten
              (Art. 17 DSGVO)
            </li>
            <li>
              <strong>Einschränkung</strong> der Verarbeitung,{" "}
              <strong>Datenübertragbarkeit</strong> und{" "}
              <strong>Widerspruch</strong> (Art. 18, 20, 21 DSGVO)
            </li>
            <li>
              <strong>Widerruf</strong> einmal erteilter Einwilligungen mit
              Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)
            </li>
          </ul>
          <p>
            Einen Export Ihrer Daten als PDF oder CSV erzeugen Sie direkt in der
            App. Für Datenschutzanfragen und für die Löschung Ihres Kontos
            wenden Sie sich bitte an{" "}
            <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
          </p>
          <p>
            <strong>Beschwerderecht (Art. 77 DSGVO).</strong> Sie haben das
            Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
            Für uns zuständig ist:
          </p>
          <p>
            Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen
            <br />
            Kavalleriestraße 2–4, 40213 Düsseldorf
            <br />
            <a href="https://www.ldi.nrw.de" target="_blank" rel="noreferrer">
              www.ldi.nrw.de
            </a>
          </p>
        </>
      ),
    },
    {
      id: "website",
      title: "XIII. Diese Website",
      body: (
        <>
          <p>
            <strong>1. Auslieferung und Server-Logfiles.</strong> Die Website
            wird über Cloudflare, Inc., 101 Townsend St, San Francisco, CA
            94107, USA ausgeliefert. Beim Abruf werden technisch bedingt
            IP-Adresse, Zeitpunkt, aufgerufene Adresse, übertragene Datenmenge
            sowie Browser- und Betriebssystemangaben verarbeitet. Das dient dem
            sicheren und stabilen Betrieb und der Abwehr von Angriffen.
            <br />
            Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Die Übermittlung in die
            USA wird auf die Standardvertragsklauseln gestützt.
          </p>
          <p>
            <strong>2. Einwilligungsverwaltung (Cookiebot).</strong> Für die
            Einwilligung zu optionalen Diensten setzen wir „Cookiebot“ der
            Usercentrics A/S, Havnegade 39, 1058 Kopenhagen, Dänemark ein. Dabei
            werden ein Einwilligungs-Kennzeichen sowie Ihre gekürzte IP-Adresse
            gespeichert, um Ihre Entscheidung nachweisen zu können. Ihre
            Einstellungen können Sie jederzeit über den Link im Fußbereich
            ändern.
            <br />
            Rechtsgrundlage: Art. 6 Abs. 1 lit. c DSGVO (rechtliche
            Verpflichtung zum Nachweis der Einwilligung) in Verbindung mit § 25
            TDDDG.
          </p>
          <p>
            <strong>3. Schriften.</strong> Die verwendete Schrift „Satoshi“ wird
            von unserem eigenen Server geladen. Es findet{" "}
            <strong>keine Verbindung zu einem Schriften-Dienst Dritter</strong>{" "}
            statt, und es wird dabei keine IP-Adresse an Dritte übermittelt.
          </p>
          <p>
            <strong>4. Keine Analyse-Werkzeuge.</strong> Wir setzen auf dieser
            Website keine Reichweitenmessung, kein Tracking und keine
            Werbenetzwerke ein.
          </p>
        </>
      ),
    },
  ],
};

export default privacyDe;
