import type { LegalDoc } from "../types";

const imprintIt: LegalDoc = {
  updated: "Dicembre 2026",
  sections: [
    {
      id: "provider",
      title: "Informazioni ai sensi del § 5 TMG",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35
          <br />
          40597 Düsseldorf
          <br />
          Germania
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contatti",
      body: (
        <p>
          Telefono: +49 176 70500118
          <br />
          E-mail: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
        </p>
      ),
    },
    {
      id: "scope",
      title: "Ambito di attività",
      body: (
        <>
          <p>
            Design grafico e di prodotto, web design, branding nonché sviluppo e
            distribuzione di software. Molt è un prodotto Dotiy.
          </p>
          <p>
            Piccolo imprenditore ai sensi del § 19 UStG — l’imposta sul valore
            aggiunto non viene esposta.
          </p>
        </>
      ),
    },
    {
      id: "responsible",
      title: "Responsabile dei contenuti ai sensi del § 18 c. 2 MStV",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35, 40597 Düsseldorf, Germania
        </p>
      ),
    },
    {
      id: "dispute",
      title: "Risoluzione delle controversie nell’UE",
      body: (
        <>
          <p>
            La Commissione europea mette a disposizione una piattaforma per la
            risoluzione delle controversie online:{" "}
            <a
              href="https://consumer-redress.ec.europa.eu"
              target="_blank"
              rel="noreferrer"
            >
              consumer-redress.ec.europa.eu
            </a>
            . Il nostro indirizzo e-mail è indicato sopra.
          </p>
          <p>
            Non siamo disposti né obbligati a partecipare a procedimenti di
            conciliazione davanti a un organismo di risoluzione delle
            controversie dei consumatori.
          </p>
        </>
      ),
    },
    {
      id: "liability",
      title: "Responsabilità per contenuti e collegamenti",
      body: (
        <p>
          I contenuti di queste pagine sono stati redatti con cura. Non possiamo
          tuttavia garantirne l’esattezza, la completezza e l’attualità. Il
          responsabile dei contenuti di una pagina esterna collegata resta
          sempre il suo fornitore.
        </p>
      ),
    },
  ],
};

export default imprintIt;
