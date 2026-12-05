import type { Dictionary } from "./en";

/** Marketing und Support duzen (wie in der App), die Rechtstexte siezen.
 *  Die Texte in `alerts` sind wörtlich die Mitteilungen aus
 *  Lessbird/NotificationManager.swift — deshalb klingen sie wie die App
 *  und nicht wie Werbung. */
const de: Dictionary = {
  locale: "de",
  localeName: "Deutsch",

  nav: {
    features: "Funktionen",
    security: "Datenschutz",
    support: "Hilfe",
    download: "Laden",
    language: "Sprache",
  },

  hero: {
    eyebrow: "Abos · Raten · Verträge",
    headline: "Jeder Vertrag.\nEine Zahl.",
    body: "Molt sammelt alles, was monatlich abgeht — und meldet sich, bevor es Geld kostet.",
    primary: "Kostenlos laden",
    secondary: "Was Molt kann",
    meta: ["Ohne Bankverbindung", "Nur fürs iPhone", "Scrollen"],
  },

  alerts: {
    eyebrow: "Der Punkt",
    title: "Geld geht selten\nmit Absicht weg.",
    body: "Es geht weg, weil eine Testphase durchläuft, eine Frist verstreicht oder eine Rate weiterläuft, die längst bezahlt ist. Molt sagt vorher Bescheid — in genau diesen Worten.",
    premiumLabel: "Premium",
    note: "Die Vorwarnungen — Testphase und Kündigungsfrist — gehören zu Molt Premium. Was heute oder morgen abgebucht wird, meldet Molt immer.",
    items: [
      {
        when: "Einen Tag vorher",
        title: "Testphase endet: Notion",
        body: "Morgen wird 9,99 € fällig. Jetzt kündigen, wenn du nicht zahlen willst.",
              premium: true,
      },
      {
        when: "Eine Woche vorher",
        title: "Kündigungsfrist: Fitnessstudio",
        body: "In einer Woche endet die Kündigungsfrist (3 Monate).",
              premium: true,
      },
      {
        when: "Am Abend davor",
        title: "Morgen: 3 Abbuchungen",
        body: "47,80 € — Spotify, Hausrat und weitere.",
              premium: false,
      },
      {
        when: "Wenn es vorbei ist",
        title: "Abbezahlt: iPhone 15",
        body: "Die letzte Rate ist durch — 41,60 € im Monat werden frei.",
              premium: false,
      },
    ],
  },

  features: {
    eyebrow: "Funktionen",
    title: "Vier Dinge, die\nMolt gut kann.",
    cards: [
      {
        label: "Verträge",
        title: "Alles, was monatlich abgeht.",
        blurb:
          "Abos, Versicherungen, Raten, Miete. Jeden Rhythmus rechnet Molt auf den Monat um — das Jahresabo genauso wie die Wochenzeitung.",
        shot: "subscriptions",
        alt: "Die Vertragsliste in Molt",
      },
      {
        label: "Belege",
        title: "Fotografieren statt tippen.",
        blurb:
          "Händler, Betrag, Datum, Mehrwertsteuer und Kategorie liest Molt direkt vom Kassenzettel ab. Für dich bleibt ein Blick darüber.",
        shot: "expenses",
        alt: "Die Ausgabenübersicht in Molt",
      },
      {
        label: "Verlauf",
        title: "Der nächste Monat steht schon da.",
        blurb:
          "Molt rechnet jede Abbuchung voraus. Du siehst, was kommt, bevor es kommt — und was im letzten Jahr wirklich abging.",
        shot: "history",
        alt: "Der Verlauf in Molt",
      },
      {
        label: "Analyse",
        title: "Wohin es wirklich geht.",
        blurb:
          "Nach Kategorie, nach Monat, nach Anbieter. Preiserhöhungen zählen ab dem Tag, an dem sie kamen — der letzte Frühling zeigt also noch die Preise vom letzten Frühling.",
        shot: "analytics",
        alt: "Die Auswertung in Molt",
      },
    ],
  },

  details: {
    eyebrow: "Dazu",
    title: "Die Kleinigkeiten, die\nden Unterschied machen.",
    items: [
      {
        title: "Geteilte Abos",
        detail: "Netflix zu viert? Molt rechnet nur deinen Anteil.",
      },
      {
        title: "Ratenzahlung",
        detail: "Anzahl der Raten eintragen — Molt weiß, wann Schluss ist.",
      },
      {
        title: "Sieben Widgets",
        detail: "Auf dem Homescreen und auf dem Sperrbildschirm.",
      },
      {
        title: "Budget je Kategorie",
        detail: "Grenze setzen. Molt meldet sich, bevor es eng wird.",
      },
      {
        title: "Spaces",
        detail: "Privat und Firma getrennt, mit einem Tipp gewechselt.",
      },
      {
        title: "Export",
        detail: "PDF, CSV und Kalender — für Excel, die Steuer oder deinen eigenen Kalender.",
      },
      {
        title: "Mit Face ID sperren",
        detail: "Wer dein Handy in der Hand hat, sieht deine Zahlen trotzdem nicht.",
      },
      {
        title: "Logos von selbst",
        detail: "Beim Tippen erkennt Molt den Dienst und holt das Logo dazu.",
      },
      {
        title: "Vier Sprachen",
        detail: "Deutsch, Englisch, Französisch und Italienisch.",
      },
    ],
  },

  trust: {
    eyebrow: "Datenschutz",
    title: "Ohne Zugriff\nauf dein Konto.",
    body: "Die meisten Finanz-Apps wollen zuerst deine Bankzugangsdaten. Molt fragt nie danach, weil es sie nicht braucht. Du trägst ein, was du eintragen willst — und sonst nichts.",
    points: [
      {
        title: "Keine Bankverbindung",
        detail: "Keine Kontonummer, keine PIN, kein TAN-Verfahren. Nie.",
      },
      {
        title: "Server in Frankfurt",
        detail: "Deine Daten liegen in Deutschland, nicht in den USA.",
      },
      {
        title: "Anmeldung mit Apple",
        detail: "Wenn du willst, ohne deine E-Mail-Adresse herzugeben.",
      },
      {
        title: "Belege in deiner iCloud",
        detail: "Die Fotos deiner Kassenzettel liegen in deinem Speicher, nicht in unserem.",
      },
    ],
  },

  numbers: {
    eyebrow: "Kurz gefasst",
    rows: [
      { label: "Sprachen", value: "4" },
      { label: "Widgets", value: "7" },
      { label: "Exportformate", value: "3" },
      { label: "Bankzugang", value: "keiner" },
    ],
  },

  cta: {
    title: "Wissen, was der\nMonat kostet.",
    body: "Molt startet kostenlos. Trag deine ersten Verträge in ein paar Minuten ein und sieh, was wirklich jeden Monat abgeht.",
    primary: "Kostenlos laden",
  },

  footer: {
    tagline: "Dein Begleiter im Abo-Dschungel.",
    product: "Produkt",
    legalCol: "Rechtliches",
    supportCol: "Hilfe",
    imprint: "Impressum",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
    support: "Hilfebereich",
    cookieSettings: "Cookie-Einstellungen",
    rights: "Molt — ein Produkt von Dotiy. Alle Rechte vorbehalten.",
    location: "Dotiy · Düsseldorf, Deutschland",
  },

  legal: {
    updated: "Stand",
    contents: "Inhalt",
    back: "Molt",
    authoritative: "Dies ist die maßgebliche Fassung dieser Erklärung.",
    authoritativeLink: "Zur deutschen Fassung",
    imprintTitle: "Impressum",
    privacyTitle: "Datenschutz",
    termsTitle: "Nutzungsbedingungen",
    supportTitle: "Support",
  },

  meta: {
    home: {
      title: "Molt — Jeder Vertrag. Eine Zahl.",
      description:
        "Molt warnt dich, bevor eine Testphase kostet, bevor eine Kündigungsfrist abläuft und bevor morgen abgebucht wird. Abos, Raten und Belege an einem Ort — ganz ohne Zugriff auf dein Bankkonto.",
    },
    imprint: {
      title: "Impressum — Molt",
      description: "Anbieterkennzeichnung nach § 5 TMG für die App Molt.",
    },
    privacy: {
      title: "Datenschutzerklärung — Molt",
      description:
        "Welche Daten Molt verarbeitet, wo sie gespeichert werden und an welche Dienste sie übermittelt werden.",
    },
    terms: {
      title: "Nutzungsbedingungen — Molt",
      description:
        "Allgemeine Geschäftsbedingungen für die Nutzung der App Molt und von Molt Premium.",
    },
    support: {
      title: "Support — Molt",
      description:
        "Hilfe zu Molt: Beleg-Scan, Abonnements, Spaces, Premium und Datenexport.",
    },
  },
};

export default de;
