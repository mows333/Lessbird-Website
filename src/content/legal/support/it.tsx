import Link from "next/link";
import type { LegalDoc } from "../types";

const supportIt: LegalDoc = {
  updated: "Dicembre 2026",
  intro: (
    <p>
      Domande, errori o richieste? Scrivici a{" "}
      <a href="mailto:hello@dotiy.de">hello@dotiy.de</a> — di norma rispondiamo
      entro pochi giorni lavorativi. Aiuta indicare il tuo dispositivo iOS, la
      versione dell’app (in fondo alle impostazioni) e, se possibile, uno
      screenshot.
    </p>
  ),
  sections: [
    {
      id: "premium",
      title: "Che cosa comprende Molt Premium?",
      body: (
        <p>
          Scansione degli scontrini con IA, abbonamenti illimitati, analisi
          dettagliate ed esportazione in PDF e CSV. Senza Premium puoi creare
          cinque abbonamenti e registrare le spese a mano.
        </p>
      ),
    },
    {
      id: "scan",
      title: "Come funziona la scansione degli scontrini?",
      body: (
        <>
          <p>
            Fotografi lo scontrino; il riconoscimento del testo gira dapprima
            direttamente sul tuo dispositivo. Poi un’IA associa esercente,
            importo, data e IVA e precompila il modulo. Controlla brevemente i
            valori prima di salvare — un riconoscimento automatico può
            sbagliare.
          </p>
          <p>
            Se il servizio non è raggiungibile, interviene il riconoscimento
            locale. Ottieni comunque un modulo compilato, solo senza categoria
            automatica.
          </p>
        </>
      ),
    },
    {
      id: "cancel",
      title: "Ho disdetto l’abbonamento — perché ce l’ho ancora?",
      body: (
        <p>
          La disdetta interrompe soltanto il rinnovo. L’accesso resta attivo
          fino al termine del periodo già pagato. Nelle impostazioni vedi quanto
          manca.
        </p>
      ),
    },
    {
      id: "lifetime",
      title: "Avevo Lessbird PRO con acquisto Lifetime",
      body: (
        <p>
          L’accesso resta invariato: abbonamenti illimitati, analisi ed
          esportazione, in modo permanente e senza ulteriori pagamenti. La
          scansione degli scontrini con IA è arrivata dopo e fa parte di Molt
          Premium.
        </p>
      ),
    },
    {
      id: "data",
      title: "Dove si trovano i miei dati?",
      body: (
        <p>
          Abbonamenti, spese e impostazioni si trovano in un database a
          Francoforte. Le immagini degli scontrini stanno nel tuo iCloud
          privato, non sui nostri server. Molt non stabilisce alcun collegamento
          bancario — tutto viene inserito o scansionato da te. I dettagli sono
          nell’<Link href="/it/legal/privacy">informativa sulla privacy</Link>.
        </p>
      ),
    },
    {
      id: "export",
      title: "Esportare i dati o cancellare l’account",
      body: (
        <p>
          Generi un’esportazione in PDF o CSV nell’app, sotto Analisi. Per
          cancellare il tuo account con tutti i dati scrivici a{" "}
          <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
        </p>
      ),
    },
    {
      id: "rename",
      title: "Quest’app non si chiamava Lessbird?",
      body: (
        <p>
          Molt è lo stesso servizio con un nuovo nome. I tuoi dati, il tuo
          account e gli acquisti restano invariati — non devi fare nulla.
        </p>
      ),
    },
  ],
};

export default supportIt;
