import type { Dictionary } from "./en";

/** Si dà del tu, come nell'app. I testi in `alerts` sono le notifiche
 *  vere e proprie di Lessbird/NotificationManager.swift. */
const it: Dictionary = {
  locale: "it",
  localeName: "Italiano",

  nav: {
    features: "Funzioni",
    security: "Privacy",
    support: "Aiuto",
    download: "Scarica",
    language: "Lingua",
  },

  hero: {
    eyebrow: "Abbonamenti · Rate · Contratti",
    headline: "Tutto quello\nche ti costa.",
    body: "Molt raccoglie tutto ciò che esce ogni mese — e te lo dice prima che costi.",
    primary: "Scarica gratis",
    secondary: "Cosa fa Molt",
    meta: ["Senza accesso alla banca", "Solo per iPhone", "Scorri"],
  },

  alerts: {
    eyebrow: "Il punto",
    title: "I soldi se ne vanno\nraramente di proposito.",
    body: "Se ne vanno perché una prova gratuita scade, perché un preavviso passa, o perché una rata continua quando è già saldata. Molt te lo dice prima — con queste parole esatte.",
    premiumLabel: "Premium",
    note: "Gli avvisi anticipati — fine prova e preavviso — fanno parte di Molt Premium. Cosa viene addebitato oggi o domani, Molt te lo dice sempre.",
    items: [
      {
        when: "Un giorno prima",
        title: "La prova finisce: Notion",
        body: "Domani verranno addebitati 9,99 €. Disdici ora se non vuoi pagare.",
              premium: true,
      },
      {
        when: "Una settimana prima",
        title: "Preavviso: palestra",
        body: "Il preavviso scade tra una settimana (3 mesi).",
              premium: true,
      },
      {
        when: "La sera prima",
        title: "Domani: 3 addebiti",
        body: "47,80 € — Spotify, assicurazione casa e altri.",
              premium: false,
      },
      {
        when: "Quando è finita",
        title: "Saldato: iPhone 15",
        body: "L'ultima rata è passata — 41,60 € al mese tornano liberi.",
              premium: false,
      },
    ],
  },

  features: {
    eyebrow: "Funzioni",
    title: "Quattro cose che\nMolt fa bene.",
    cards: [
      {
        label: "Contratti",
        title: "Tutto quello che esce ogni mese.",
        blurb:
          "Abbonamenti, assicurazioni, rate, affitto. Molt riporta ogni ritmo al mese — l'abbonamento annuale come il settimanale.",
        shot: "subscriptions",
        alt: "L'elenco dei contratti in Molt",
      },
      {
        label: "Scontrini",
        title: "Fotografa invece di digitare.",
        blurb:
          "Negozio, importo, data, IVA e categoria vengono letti direttamente dallo scontrino. A te resta solo un'occhiata.",
        shot: "expenses",
        alt: "Le spese in Molt",
      },
      {
        label: "Cronologia",
        title: "Il mese prossimo è già lì.",
        blurb:
          "Molt calcola in anticipo ogni addebito. Vedi cosa arriva prima che arrivi — e cosa è uscito davvero l'anno scorso.",
        shot: "history",
        alt: "La cronologia in Molt",
      },
      {
        label: "Analisi",
        title: "Dove finiscono davvero.",
        blurb:
          "Per categoria, per mese, per fornitore. Gli aumenti contano dal giorno in cui sono arrivati: la primavera scorsa mantiene i prezzi della primavera scorsa.",
        shot: "analytics",
        alt: "L'analisi in Molt",
      },
    ],
  },

  details: {
    eyebrow: "Inoltre",
    title: "I dettagli che\nfanno la differenza.",
    items: [
      {
        title: "Abbonamenti condivisi",
        detail: "Netflix in quattro? Molt conta solo la tua parte.",
      },
      {
        title: "Pagamento a rate",
        detail: "Inserisci il numero di rate — Molt sa quando finisce.",
      },
      {
        title: "Sette widget",
        detail: "Sulla schermata home e su quella di blocco.",
      },
      {
        title: "Un budget per categoria",
        detail: "Metti un limite. Molt avvisa prima che si stringa.",
      },
      {
        title: "Spazi",
        detail: "Privato e lavoro separati, si cambia con un tocco.",
      },
      {
        title: "Esportazione",
        detail: "PDF, CSV e calendario — per Excel, il commercialista o la tua agenda.",
      },
      {
        title: "Blocco con Face ID",
        detail: "Anche con il telefono in mano, i tuoi numeri restano tuoi.",
      },
      {
        title: "Loghi automatici",
        detail: "Molt riconosce il servizio mentre scrivi e aggiunge il logo.",
      },
      {
        title: "Quattro lingue",
        detail: "Tedesco, inglese, francese e italiano.",
      },
    ],
  },

  trust: {
    eyebrow: "Privacy",
    title: "Senza accesso\nal tuo conto.",
    body: "Quasi tutte le app di finanza chiedono prima le credenziali bancarie. Molt non le chiede mai, perché non le serve. Inserisci quello che vuoi — e nient'altro.",
    points: [
      {
        title: "Nessun accesso bancario",
        detail: "Nessun numero di conto, nessun PIN, nessun codice. Mai.",
      },
      {
        title: "Server a Francoforte",
        detail: "I tuoi dati restano in Germania, non negli Stati Uniti.",
      },
      {
        title: "Accesso con Apple",
        detail: "Se vuoi, senza dare il tuo indirizzo e-mail.",
      },
      {
        title: "Scontrini nel tuo iCloud",
        detail: "Le foto degli scontrini restano nel tuo spazio, non nel nostro.",
      },
    ],
  },

  numbers: {
    eyebrow: "In breve",
    rows: [
      { label: "Lingue", value: "4" },
      { label: "Widget", value: "7" },
      { label: "Formati di esportazione", value: "3" },
      { label: "Accesso bancario", value: "nessuno" },
    ],
  },

  cta: {
    title: "Sapere quanto\ncosta il mese.",
    body: "Molt parte gratis. Inserisci i primi contratti in pochi minuti e guarda cosa esce davvero ogni mese.",
    primary: "Scarica gratis",
  },

  footer: {
    tagline: "La tua guida nella giungla degli abbonamenti.",
    product: "Prodotto",
    legalCol: "Note legali",
    supportCol: "Aiuto",
    imprint: "Note legali",
    privacy: "Privacy",
    terms: "Condizioni d'uso",
    support: "Centro assistenza",
    cookieSettings: "Preferenze cookie",
    rights: "Molt — un prodotto Dotiy. Tutti i diritti riservati.",
    location: "Dotiy · Düsseldorf, Germania",
  },

  legal: {
    updated: "Aggiornato",
    contents: "Indice",
    back: "Molt",
    authoritative:
      "Questa traduzione è fornita per comodità. Fa fede la versione tedesca.",
    authoritativeLink: "Leggi la versione tedesca",
    imprintTitle: "Note legali",
    privacyTitle: "Privacy",
    termsTitle: "Condizioni d'uso",
    supportTitle: "Assistenza",
  },

  meta: {
    home: {
      title: "Molt — Tutto quello che ti costa.",
      description:
        "Molt ti avvisa prima che una prova gratuita diventi a pagamento, prima che scada un preavviso e prima degli addebiti di domani. Abbonamenti, rate e scontrini in un unico posto — senza mai toccare il tuo conto bancario.",
    },
    imprint: {
      title: "Note legali — Molt",
      description: "Informazioni sul fornitore dell'app Molt.",
    },
    privacy: {
      title: "Privacy — Molt",
      description:
        "Quali dati tratta Molt, dove vengono conservati e a quali servizi vengono trasmessi.",
    },
    terms: {
      title: "Condizioni d'uso — Molt",
      description:
        "Condizioni generali per l'uso dell'app Molt e di Molt Premium.",
    },
    support: {
      title: "Assistenza — Molt",
      description:
        "Aiuto su Molt: scansione scontrini, abbonamenti, spazi, Premium ed esportazione dei dati.",
    },
  },
};

export default it;
