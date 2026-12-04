import type { Dictionary } from "./en";

/** Marketing und Support duzen (wie in der App), die Rechtstexte siezen.
 *  Schlagzeilen aus Tools/SCREENSHOT_TEXTE.md im App-Repo. */
const de: Dictionary = {
  locale: "de",
  localeName: "Deutsch",

  nav: {
    features: "Funktionen",
    pricing: "Preise",
    support: "Hilfe",
    download: "Laden",
    language: "Sprache",
  },

  hero: {
    headline: "Jeder Vertrag.\nEine Zahl.",
    body: "Abos, Raten und Rechnungen an einem Ort.",
    primary: "App laden",
    secondary: "Funktionen ansehen",
    meta: ["Abos · Raten · Belege", "iPhone · kostenlos starten", "Scrollen"],
  },

  showcase: {
    eyebrow: "Die App",
    title: "Alles an\neinem Ort.",
  },

  numbers: {
    eyebrow: "Kurz gefasst",
    rows: [
      { label: "Sprachen", value: "4" },
      { label: "Verträge gratis", value: "5" },
      { label: "Premium im Jahr", value: "29,99 €" },
      { label: "Bankzugang", value: "keiner" },
    ],
  },

  features: {
    eyebrow: "Funktionen",
    title: "Gebaut für den\nAbo-Dschungel.",
    cards: [
      {
        label: "Verträge",
        title: "Kündigen, bevor es teuer wird.",
        blurb: "Molt kennt jede Frist und meldet sich rechtzeitig.",
        shot: "subscriptions",
        alt: "Die Vertragsliste in Molt",
      },
      {
        label: "Ausgaben",
        title: "Foto statt Tippen.",
        blurb: "Kassenzettel scannen — Betrag, Händler, Kategorie fertig.",
        shot: "expenses",
        alt: "Die Ausgabenübersicht in Molt",
      },
      {
        label: "Verlauf",
        title: "Was war, was kommt.",
        blurb: "Jede Abbuchung Monat für Monat — auch die von morgen.",
        shot: "history",
        alt: "Der Verlauf in Molt",
      },
      {
        label: "Analyse",
        title: "Sieh, wohin dein Geld geht.",
        blurb: "Kategorien, Trends und die teuersten Posten auf einen Blick.",
        shot: "analytics",
        alt: "Die Auswertung in Molt",
      },
      {
        label: "Budgets",
        title: "Dein Limit, deine Regel.",
        blurb: "Budgets je Kategorie. Molt warnt, bevor es eng wird.",
        shot: "budget",
        alt: "Kategorie-Budgets in Molt",
      },
    ],
    traits: [
      {
        title: "Keine Bankverbindung",
        detail: "Jeder Eintrag bleibt von Hand und bleibt deiner.",
      },
      {
        title: "Logos ergänzen sich selbst",
        detail: "Dienste werden beim Tippen erkannt.",
      },
      {
        title: "Überall synchron",
        detail: "Anmeldung mit Apple, auf allen Geräten.",
      },
    ],
  },

  pricing: {
    eyebrow: "Preise",
    title: "Kostenlos starten.\nEin Upgrade.",
    includedTitle: "In jedem Plan enthalten",
    included: [
      "Beleg-Scan mit KI — Händler, Betrag, Datum und Mehrwertsteuer",
      "Unbegrenzt viele Abos (fünf sind kostenlos)",
      "Ausführliche Statistiken und Auswertungen",
      "Export als PDF und CSV — für Excel oder die Steuerberatung",
    ],
    note: "Die Pläne unterscheiden sich nur in der Laufzeit. Molt startet kostenlos, und jeder Kauf läuft über den App Store.",
    chooseLabel: "Plan für Molt Premium wählen",
    youPay: "Du zahlst",
    cta: "Holen:",
    plans: [
      {
        id: "month",
        name: "1 Monat",
        price: "3,99 €",
        cadence: "pro Monat",
        perMonth: "3,99 € / Monat",
        angle: "Jederzeit kündbar — gut, um Premium auszuprobieren.",
        badge: null,
      },
      {
        id: "year",
        name: "1 Jahr",
        price: "29,99 €",
        cadence: "pro Jahr",
        perMonth: "2,50 € / Monat",
        angle: "Pro Monat 37 % günstiger als die monatliche Zahlung.",
        badge: "Bester Preis",
      },
    ],
  },

  cta: {
    title: "Nie wieder den Überblick\nüber Abos verlieren.",
    body: "Molt startet kostenlos. Trag deine ersten fünf Abos in ein paar Minuten ein und sieh genau, was der nächste Monat kostet.",
    primary: "App laden",
    secondary: "Preise ansehen",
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
        "Molt sammelt jedes Abo, jede Rate und jeden Vertrag an einem Ort. Beleg scannen, Budget je Kategorie setzen und sehen, was der nächste Monat kostet — auf dem iPhone.",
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
