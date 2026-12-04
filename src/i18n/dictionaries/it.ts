import type { Dictionary } from "./en";

/** Duzen — wie in der italienischen Fassung der App.
 *  Schlagzeilen aus Tools/SCREENSHOT_TEXTE.md im App-Repo. */
const it: Dictionary = {
  locale: "it",
  localeName: "Italiano",

  nav: {
    features: "Funzioni",
    pricing: "Prezzi",
    support: "Aiuto",
    download: "Scarica",
    language: "Lingua",
  },

  hero: {
    headline: "Tutto quello\nche ti costa.",
    body: "Abbonamenti, rate e contratti in un unico posto.",
    primary: "Scarica l’app",
    secondary: "Vedi le funzioni",
    meta: ["Abbonamenti · Rate · Scontrini", "iPhone · inizi gratis", "Scorri"],
  },

  showcase: {
    eyebrow: "L’app",
    title: "Tutto in\nun posto.",
  },

  numbers: {
    eyebrow: "In breve",
    rows: [
      { label: "Lingue", value: "4" },
      { label: "Contratti gratis", value: "5" },
      { label: "Premium all’anno", value: "29,99 €" },
      { label: "Accesso bancario", value: "Nessuno" },
    ],
  },

  features: {
    eyebrow: "Funzioni",
    title: "Fatto per la giungla\ndegli abbonamenti.",
    cards: [
      {
        label: "Contratti",
        title: "Disdici prima che costi.",
        blurb: "Molt conosce ogni scadenza e ti avvisa in tempo.",
        shot: "subscriptions",
        alt: "L’elenco dei contratti in Molt",
      },
      {
        label: "Spese",
        title: "Fotografa, non digitare.",
        blurb: "Scansiona lo scontrino: importo, negozio, categoria.",
        shot: "expenses",
        alt: "La schermata delle spese in Molt",
      },
      {
        label: "Cronologia",
        title: "Cosa è stato, cosa arriva.",
        blurb: "Ogni addebito mese per mese — anche quelli futuri.",
        shot: "history",
        alt: "La cronologia in Molt",
      },
      {
        label: "Analisi",
        title: "Dove finiscono i soldi.",
        blurb: "Categorie, tendenze e le voci più care a colpo d’occhio.",
        shot: "analytics",
        alt: "La schermata di analisi in Molt",
      },
      {
        label: "Budget",
        title: "Il tuo limite, la tua regola.",
        blurb: "Un budget per categoria. Molt avvisa prima che si stringa.",
        shot: "budget",
        alt: "I budget per categoria in Molt",
      },
    ],
    traits: [
      {
        title: "Nessun collegamento bancario",
        detail: "Ogni voce resta manuale e resta tua.",
      },
      {
        title: "I loghi si completano da soli",
        detail: "I servizi vengono riconosciuti mentre scrivi.",
      },
      {
        title: "Sincronizzato ovunque",
        detail: "Accesso con Apple, su tutti i dispositivi.",
      },
    ],
  },

  pricing: {
    eyebrow: "Prezzi",
    title: "Si parte gratis.\nUn solo upgrade.",
    includedTitle: "In ogni piano",
    included: [
      "Scansione degli scontrini con IA — negozio, importo, data e IVA",
      "Abbonamenti illimitati (cinque sono gratuiti)",
      "Statistiche dettagliate e analisi delle spese",
      "Esportazione PDF e CSV per un foglio di calcolo o il commercialista",
    ],
    note: "I piani differiscono solo per la durata. Molt si usa gratis all’inizio e ogni acquisto passa dall’App Store.",
    chooseLabel: "Scegli un piano Molt Premium",
    youPay: "Paghi",
    cta: "Scegli:",
    plans: [
      {
        id: "month",
        name: "1 mese",
        price: "3,99 €",
        cadence: "al mese",
        perMonth: "3,99 € / mese",
        angle: "Disdici quando vuoi — utile per provare Premium.",
        badge: null,
      },
      {
        id: "year",
        name: "1 anno",
        price: "29,99 €",
        cadence: "all’anno",
        perMonth: "2,50 € / mese",
        angle: "Al mese costa il 37 % in meno del pagamento mensile.",
        badge: "Prezzo migliore",
      },
    ],
  },

  cta: {
    title: "Non perdere più il filo\ndegli abbonamenti.",
    body: "Molt si parte gratis. Inserisci i tuoi primi cinque abbonamenti in pochi minuti e vedi esattamente quanto costa il mese prossimo.",
    primary: "Scarica l’app",
    secondary: "Vedi i prezzi",
  },

  footer: {
    tagline: "Il tuo compagno nella giungla degli abbonamenti.",
    product: "Prodotto",
    legalCol: "Note legali",
    supportCol: "Aiuto",
    imprint: "Note legali",
    privacy: "Privacy",
    terms: "Condizioni d’uso",
    support: "Centro assistenza",
    cookieSettings: "Impostazioni cookie",
    rights: "Molt — un prodotto Dotiy. Tutti i diritti riservati.",
    location: "Dotiy · Düsseldorf, Germania",
  },

  legal: {
    updated: "Ultimo aggiornamento",
    contents: "Indice",
    back: "Molt",
    authoritative:
      "Questa traduzione è fornita per comodità. Fa fede soltanto la versione tedesca.",
    authoritativeLink: "Leggi la versione tedesca",
    imprintTitle: "Note legali",
    privacyTitle: "Privacy",
    termsTitle: "Condizioni d’uso",
    supportTitle: "Assistenza",
  },

  meta: {
    home: {
      title: "Molt — Tutto quello che ti costa",
      description:
        "Molt raccoglie ogni abbonamento, ogni rata e ogni contratto in un unico posto. Scansiona uno scontrino, fissa un budget per categoria e vedi quanto costa il mese prossimo — su iPhone.",
    },
    imprint: {
      title: "Note legali — Molt",
      description:
        "Identificazione del fornitore ai sensi del § 5 TMG per l’app Molt.",
    },
    privacy: {
      title: "Privacy — Molt",
      description:
        "Quali dati tratta Molt, dove vengono conservati e a quali servizi vengono trasmessi.",
    },
    terms: {
      title: "Condizioni d’uso — Molt",
      description:
        "Condizioni generali per l’uso dell’app Molt e di Molt Premium.",
    },
    support: {
      title: "Assistenza — Molt",
      description:
        "Aiuto su Molt: scansione scontrini, abbonamenti, spazi, Premium ed esportazione dei dati.",
    },
  },
};

export default it;
