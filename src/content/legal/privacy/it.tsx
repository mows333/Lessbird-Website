import type { LegalDoc } from "../types";

const privacyIt: LegalDoc = {
  updated: "Dicembre 2026",
  sections: [
    {
      id: "general",
      title: "I. Informazioni generali e titolare del trattamento",
      body: (
        <>
          <p>
            Ti ringraziamo per l’interesse verso la nostra app «Molt» (già
            «Lessbird»). La protezione dei tuoi dati personali ci sta a cuore.
            Trattiamo i tuoi dati personali in modo riservato e nel rispetto
            delle norme di legge sulla protezione dei dati e della presente
            informativa.
          </p>
          <p>
            <strong>Titolare del trattamento</strong>
            <br />
            Mohammad Al Masalmeh
            <br />
            Capitostraße 35, 40597 Düsseldorf, Germania
            <br />
            E-mail: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
          </p>
          <p>
            La nomina di un responsabile della protezione dei dati non è
            prevista per legge. Per richieste in materia di protezione dei dati
            rivolgiti direttamente all’indirizzo indicato sopra.
          </p>
        </>
      ),
    },
    {
      id: "app-data",
      title: "II. Raccolta e uso dei dati nell’app",
      body: (
        <>
          <p>
            <strong>1. Registrazione e accesso («Sign in with Apple»)</strong>
            <br />
            Accedi alla nostra app con il tuo ID Apple. Il fornitore è Apple
            Inc., One Apple Park Way, Cupertino, CA 95014, USA. A seconda delle
            tue impostazioni, Apple ci trasmette un ID utente univoco e
            specifico dell’app, il tuo indirizzo e-mail (o un indirizzo relay
            generato da Apple) e il tuo nome, se decidi di condividerlo. Questi
            dati servono a creare il tuo account e a sincronizzare i dati su più
            dispositivi.
            <br />
            Base giuridica: art. 6, par. 1, lett. b GDPR (esecuzione del
            contratto).
          </p>
          <p>
            <strong>2. Conservazione dei dati di contenuto</strong>
            <br />
            Affinché l’app possa svolgere la sua funzione, conserviamo sui
            nostri server i dati che inserisci. Tra questi:
          </p>
          <ul>
            <li>
              nomi dei servizi sottoscritti, prezzi e cicli di pagamento
            </li>
            <li>
              spese con esercente, importo, data, categoria, IVA, numero dello
              scontrino e note
            </li>
            <li>categorie, spazi e budget per categoria</li>
            <li>
              impostazioni dei promemoria, budget e impostazioni della valuta
            </li>
          </ul>
          <p>
            Questi dati sono associati al tuo ID utente e accessibili solo a te
            dopo l’accesso. La separazione è imposta a livello di database
            tramite Row Level Security.
          </p>
          <p>
            <strong>3. Hosting e backend (Supabase)</strong>
            <br />
            Per la conservazione dei dati e l’autenticazione utilizziamo i
            servizi di Supabase Inc., 970 Folsom St, San Francisco, CA 94107,
            USA. I dati sono conservati fisicamente su server di Amazon Web
            Services (AWS) a{" "}
            <strong>Francoforte, Germania (eu-central-1)</strong>. Non si può
            tuttavia escludere del tutto un accesso tecnico di assistenza dagli
            Stati Uniti. Il trasferimento verso gli Stati Uniti si fonda sulle
            clausole contrattuali tipo della Commissione europea.
          </p>
        </>
      ),
    },
    {
      id: "scan",
      title: "III. Scansione degli scontrini con intelligenza artificiale",
      body: (
        <>
          <p>
            Molt può leggere scontrini e fatture. Il procedimento avviene in due
            fasi:
          </p>
          <p>
            <strong>1. Riconoscimento del testo sul dispositivo.</strong> Prima
            Apple Vision legge il testo dalla foto — esclusivamente in locale
            sul tuo dispositivo. Questo trattamento non lascia il dispositivo.
          </p>
          <p>
            <strong>2. Interpretazione tramite l’API Gemini.</strong> Poi{" "}
            <strong>l’immagine dello scontrino e il testo riconosciuto</strong>{" "}
            vengono trasmessi alla nostra funzione server presso Supabase
            (Francoforte) e da lì all’interfaccia Gemini di Google, affinché
            esercente, importo, data e aliquota IVA possano essere associati tra
            loro. Il fornitore è Google Ireland Limited, Gordon House, Barrow
            Street, Dublino 4, Irlanda; il trattamento può avvenire anche fuori
            dall’UE.
          </p>
          <p>
            Non conserviamo sui nostri server le immagini degli scontrini
            trasmesse. Viene registrato soltanto il numero delle tue richieste
            al giorno, per applicare un limite di utilizzo.
          </p>
          <p>
            <strong>Nota:</strong> gli scontrini possono contenere informazioni
            sensibili. La scansione è facoltativa — le spese si possono sempre
            inserire interamente a mano. In tal caso non avviene alcuna
            trasmissione a Google.
            <br />
            Base giuridica: art. 6, par. 1, lett. b GDPR, poiché la scansione è
            una funzione a pagamento da te richiesta.
          </p>
        </>
      ),
    },
    {
      id: "icloud",
      title: "IV. Immagini degli scontrini in iCloud",
      body: (
        <p>
          Gli scontrini fotografati vengono archiviati nel tuo{" "}
          <strong>database iCloud privato (Apple CloudKit)</strong> e messi in
          cache anche in locale sul dispositivo. Si trovano quindi nel tuo
          account Apple e non sui nostri server. Senza accesso a iCloud le
          immagini restano esclusivamente in locale sul tuo dispositivo. Per il
          trattamento in iCloud vale l’informativa sulla privacy di Apple; noi
          non abbiamo alcun accesso a quell’archivio.
        </p>
      ),
    },
    {
      id: "third-parties",
      title: "V. Servizi e contenuti di terzi",
      body: (
        <>
          <p>
            Perché l’app resti comoda da usare (loghi automatici, link,
            suggerimenti di categoria) interroghiamo interfacce esterne. Per
            ragioni tecniche il tuo indirizzo IP viene allora trasmesso al
            rispettivo fornitore.
          </p>
          <p>
            <strong>
              1. Clearbit (ricerca dei loghi e completamento automatico)
            </strong>
            <br />
            Per mostrare automaticamente i loghi e i link ai siti adeguati
            utilizziamo l’API di Clearbit (un servizio di HubSpot, Inc., 25
            First Street, 2nd Floor, Cambridge, MA 02141, USA). Vengono
            trasmessi il termine cercato (ad es. «Netflix») e il tuo indirizzo
            IP.
            <br />
            Base giuridica: art. 6, par. 1, lett. f GDPR (legittimo interesse a
            una presentazione comoda).
          </p>
          <p>
            <strong>2. Servizi Google (favicon, ricerca, Gemini)</strong>
            <br />
            Per caricare i loghi, generare i link di ricerca per la disdetta e
            individuare il dominio corretto utilizziamo servizi di Google
            Ireland Limited, Gordon House, Barrow Street, Dublino 4, Irlanda.
            Vengono trasmessi il nome o il dominio in questione e il tuo
            indirizzo IP — nessun importo e nessun dato bancario.
            <br />
            Base giuridica: art. 6, par. 1, lett. f GDPR (legittimo interesse al
            funzionamento).
          </p>
        </>
      ),
    },
    {
      id: "device",
      title: "VI. Funzioni locali sul tuo dispositivo",
      body: (
        <>
          <p>
            <strong>1. Face ID / Touch ID</strong>
            <br />
            Puoi proteggere l’app con la biometria, se vuoi. L’autenticazione
            avviene esclusivamente in locale tramite l’interfaccia
            LocalAuthentication di Apple. In nessun momento abbiamo accesso ai
            tuoi dati biometrici; l’app riceve dal sistema operativo soltanto
            l’informazione se la verifica è riuscita.
          </p>
          <p>
            <strong>2. Notifiche</strong>
            <br />
            L’app invia promemoria locali per i pagamenti in scadenza. Vengono
            generati e programmati in locale sul tuo dispositivo. Nessun dato
            viene trasmesso a server push esterni.
          </p>
        </>
      ),
    },
    {
      id: "purchases",
      title: "VII. Acquisti in-app (App Store)",
      body: (
        <p>
          Quando acquisti «Molt Premium», il pagamento è gestito interamente
          dall’App Store di Apple. Da Apple riceviamo soltanto l’informazione su
          quale prodotto è attivo e quando termina, per sbloccare le funzioni.
          Non abbiamo alcun accesso ai dati della tua carta di credito né alle
          tue coordinate bancarie.
        </p>
      ),
    },
    {
      id: "recipients",
      title: "VIII. Panoramica dei destinatari",
      body: (
        <>
          <p>
            I seguenti fornitori possono ricevere dati personali nell’ambito
            delle funzioni descritte sopra:
          </p>
          <dl>
            <div>
              <dt>Supabase Inc. (USA), server a Francoforte</dt>
              <dd>
                Database e accesso. Responsabile del trattamento; trasferimento
                verso gli USA sulla base delle clausole contrattuali tipo.
              </dd>
            </div>
            <div>
              <dt>Google Ireland Limited (Irlanda)</dt>
              <dd>
                Gemini per la scansione degli scontrini, servizi di favicon e
                ricerca per loghi e link di disdetta. Il trattamento può
                avvenire anche fuori dall’UE.
              </dd>
            </div>
            <div>
              <dt>HubSpot, Inc. / Clearbit (USA)</dt>
              <dd>
                Ricerca di logo e dominio quando crei un contratto.
              </dd>
            </div>
            <div>
              <dt>
                Apple Inc. (USA) e Apple Distribution International (Irlanda)
              </dt>
              <dd>
                Accesso con Apple, archiviazione iCloud delle immagini degli
                scontrini, gestione degli acquisti in-app.
              </dd>
            </div>
            <div>
              <dt>Cloudflare, Inc. (USA)</dt>
              <dd>Distribuzione di questo sito web.</dd>
            </div>
            <div>
              <dt>Usercentrics A/S (Danimarca), «Cookiebot»</dt>
              <dd>Gestione del consenso su questo sito web.</dd>
            </div>
          </dl>
          <p>
            Al di fuori di questo non trasmettiamo i tuoi dati. Non vendiamo
            dati.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "IX. Tempi di conservazione",
      body: (
        <>
          <p>
            Conserviamo i dati personali solo per il tempo necessario alla
            rispettiva finalità:
          </p>
          <ul>
            <li>
              <strong>Dati dell’account e di contenuto</strong> (contratti,
              spese, categorie, budget, impostazioni): finché non cancelli il
              tuo account o ne richiedi la cancellazione. Dopo la cancellazione
              i dati vengono rimossi senza indugio e al più tardi entro 30
              giorni.
            </li>
            <li>
              <strong>Contatore delle richieste di scansione</strong>: al
              massimo 30 giorni, poiché serve solo ad applicare il limite
              giornaliero di utilizzo.
            </li>
            <li>
              <strong>Immagini degli scontrini</strong>: esclusivamente nel tuo
              iCloud e in locale sul tuo dispositivo — la durata la decidi
              quindi tu.
            </li>
            <li>
              <strong>File di log di questo sito</strong>: di norma pochi
              giorni, dopodiché vengono cancellati o anonimizzati
              automaticamente.
            </li>
            <li>
              <strong>Corrispondenza via e-mail</strong>: fino alla conclusione
              della richiesta, poi fino alla scadenza di eventuali termini di
              conservazione di legge.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "automated",
      title: "X. Nessun processo decisionale automatizzato",
      body: (
        <p>
          Non viene effettuato alcun processo decisionale automatizzato,
          compresa la profilazione, ai sensi dell’art. 22 GDPR. Il
          riconoscimento degli scontrini si limita a proporre dei valori; sei tu
          a decidere se accettarli. Non vengono creati profili creditizi, di
          scoring o pubblicitari.
        </p>
      ),
    },
    {
      id: "minors",
      title: "XI. Minori",
      body: (
        <p>
          L’app non si rivolge ai bambini. Dovrebbe essere usata solo da persone
          che hanno compiuto 16 anni. Non raccogliamo consapevolmente dati di
          minori di 16 anni. Se veniamo a sapere che un account è stato creato
          senza il necessario consenso di chi esercita la responsabilità
          genitoriale, lo cancelliamo insieme ai dati collegati.
        </p>
      ),
    },
    {
      id: "rights",
      title: "XII. I tuoi diritti",
      body: (
        <>
          <p>In base al GDPR hai i seguenti diritti:</p>
          <ul>
            <li>
              <strong>Accesso</strong> ai dati personali che trattiamo sul tuo
              conto (art. 15 GDPR)
            </li>
            <li>
              <strong>Rettifica</strong> di dati inesatti o integrazione dei
              dati conservati (art. 16 GDPR)
            </li>
            <li>
              <strong>Cancellazione</strong> del tuo account e di tutti i dati
              collegati (art. 17 GDPR)
            </li>
            <li>
              <strong>Limitazione</strong> del trattamento,{" "}
              <strong>portabilità dei dati</strong> e{" "}
              <strong>opposizione</strong> (artt. 18, 20, 21 GDPR)
            </li>
            <li>
              <strong>Revoca</strong> di un consenso prestato, con effetto per
              il futuro (art. 7, par. 3 GDPR)
            </li>
          </ul>
          <p>
            Puoi generare un’esportazione dei tuoi dati in PDF o CSV
            direttamente nell’app. Per richieste sulla protezione dei dati e per
            la cancellazione dell’account scrivi a{" "}
            <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
          </p>
          <p>
            <strong>Diritto di reclamo (art. 77 GDPR).</strong> Hai il diritto
            di proporre reclamo a un’autorità di controllo per la protezione dei
            dati. L’autorità competente per noi è:
          </p>
          <p>
            Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen
            <br />
            Kavalleriestraße 2–4, 40213 Düsseldorf, Germania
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
      title: "XIII. Questo sito web",
      body: (
        <>
          <p>
            <strong>1. Distribuzione e file di log.</strong> Il sito è
            distribuito tramite Cloudflare, Inc., 101 Townsend St, San
            Francisco, CA 94107, USA. Alla consultazione vengono trattati, per
            ragioni tecniche, l’indirizzo IP, l’orario, l’indirizzo richiesto,
            la quantità di dati trasferiti nonché informazioni su browser e
            sistema operativo. Ciò serve a un funzionamento sicuro e stabile e
            alla difesa da attacchi.
            <br />
            Base giuridica: art. 6, par. 1, lett. f GDPR. Il trasferimento verso
            gli Stati Uniti si fonda sulle clausole contrattuali tipo.
          </p>
          <p>
            <strong>2. Gestione del consenso (Cookiebot).</strong> Per il
            consenso ai servizi facoltativi utilizziamo «Cookiebot» di
            Usercentrics A/S, Havnegade 39, 1058 Copenaghen, Danimarca. Vengono
            registrati un identificativo del consenso e il tuo indirizzo IP
            abbreviato, per poter dimostrare la tua scelta. Puoi modificare le
            impostazioni in qualsiasi momento tramite il link a piè di pagina.
            <br />
            Base giuridica: art. 6, par. 1, lett. c GDPR (obbligo di legge di
            dimostrare il consenso) in combinato disposto con il § 25 TDDDG.
          </p>
          <p>
            <strong>3. Caratteri tipografici.</strong> Il carattere «Satoshi»
            utilizzato viene caricato dal nostro server. Non avviene{" "}
            <strong>alcun collegamento a un servizio di font di terzi</strong> e
            nessun indirizzo IP viene trasmesso a terzi.
          </p>
          <p>
            <strong>4. Nessuno strumento di analisi.</strong> Su questo sito non
            utilizziamo né misurazione del pubblico, né tracciamento, né circuiti
            pubblicitari.
          </p>
        </>
      ),
    },
  ],
};

export default privacyIt;
