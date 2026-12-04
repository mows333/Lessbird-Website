import type { Dictionary } from "./en";

/** Vouvoiement — wie in der französischen Fassung der App.
 *  Schlagzeilen aus Tools/SCREENSHOT_TEXTE.md im App-Repo. */
const fr: Dictionary = {
  locale: "fr",
  localeName: "Français",

  nav: {
    features: "Fonctions",
    pricing: "Tarifs",
    support: "Aide",
    download: "Télécharger",
    language: "Langue",
  },

  hero: {
    headline: "Tout ce qui\nvous coûte.",
    body: "Abonnements, mensualités et contrats au même endroit.",
    primary: "Télécharger",
    secondary: "Voir les fonctions",
    meta: ["Abonnements · Mensualités · Reçus", "iPhone · gratuit au départ", "Faites défiler"],
  },

  showcase: {
    eyebrow: "L’app",
    title: "Tout au\nmême endroit.",
  },

  numbers: {
    eyebrow: "En bref",
    rows: [
      { label: "Langues", value: "4" },
      { label: "Contrats gratuits", value: "5" },
      { label: "Premium par an", value: "29,99 €" },
      { label: "Accès bancaire", value: "Aucun" },
    ],
  },

  features: {
    eyebrow: "Fonctions",
    title: "Conçu pour la jungle\ndes abonnements.",
    cards: [
      {
        label: "Contrats",
        title: "Résiliez avant de trop payer.",
        blurb: "Molt connaît chaque préavis et vous prévient à temps.",
        shot: "subscriptions",
        alt: "La liste des contrats dans Molt",
      },
      {
        label: "Dépenses",
        title: "Photographiez, ne tapez plus.",
        blurb: "Scannez un ticket : montant, commerçant, catégorie.",
        shot: "expenses",
        alt: "L’écran des dépenses dans Molt",
      },
      {
        label: "Historique",
        title: "Le passé et ce qui arrive.",
        blurb: "Chaque prélèvement, mois après mois — à venir compris.",
        shot: "history",
        alt: "L’historique dans Molt",
      },
      {
        label: "Analyse",
        title: "Où part votre argent.",
        blurb: "Catégories, tendances et les postes les plus chers.",
        shot: "analytics",
        alt: "L’écran d’analyse dans Molt",
      },
      {
        label: "Budgets",
        title: "Votre limite, votre règle.",
        blurb: "Un budget par catégorie. Molt alerte avant que ça serre.",
        shot: "budget",
        alt: "Les budgets par catégorie dans Molt",
      },
    ],
    traits: [
      {
        title: "Aucune connexion bancaire",
        detail: "Chaque saisie reste manuelle et vous appartient.",
      },
      {
        title: "Les logos se complètent seuls",
        detail: "Les services sont reconnus pendant la saisie.",
      },
      {
        title: "Synchronisé partout",
        detail: "Connexion avec Apple, sur tous vos appareils.",
      },
    ],
  },

  pricing: {
    eyebrow: "Tarifs",
    title: "Gratuit au départ.\nUne seule option.",
    includedTitle: "Compris dans chaque formule",
    included: [
      "Scan de reçus par IA — commerçant, montant, date et TVA",
      "Abonnements illimités (cinq sont gratuits)",
      "Statistiques détaillées et analyses des dépenses",
      "Export PDF et CSV pour un tableur ou votre comptable",
    ],
    note: "Les formules ne diffèrent que par la durée d’engagement. Molt est gratuit au départ, et chaque achat passe par l’App Store.",
    chooseLabel: "Choisir une formule Molt Premium",
    youPay: "Vous payez",
    cta: "Choisir :",
    plans: [
      {
        id: "month",
        name: "1 mois",
        price: "3,99 €",
        cadence: "par mois",
        perMonth: "3,99 € / mois",
        angle: "Résiliable à tout moment — idéal pour essayer Premium.",
        badge: null,
      },
      {
        id: "year",
        name: "1 an",
        price: "29,99 €",
        cadence: "par an",
        perMonth: "2,50 € / mois",
        angle: "Revient à 37 % de moins par mois que le paiement mensuel.",
        badge: "Meilleur prix",
      },
    ],
  },

  cta: {
    title: "Ne perdez plus le fil\nde vos abonnements.",
    body: "Molt est gratuit au départ. Saisissez vos cinq premiers abonnements en quelques minutes et voyez exactement ce que coûte le mois prochain.",
    primary: "Télécharger",
    secondary: "Voir les tarifs",
  },

  footer: {
    tagline: "Votre compagnon dans la jungle des abonnements.",
    product: "Produit",
    legalCol: "Mentions légales",
    supportCol: "Aide",
    imprint: "Mentions légales",
    privacy: "Confidentialité",
    terms: "Conditions d’utilisation",
    support: "Centre d’aide",
    cookieSettings: "Réglages des cookies",
    rights: "Molt — un produit Dotiy. Tous droits réservés.",
    location: "Dotiy · Düsseldorf, Allemagne",
  },

  legal: {
    updated: "Dernière mise à jour",
    contents: "Sommaire",
    back: "Molt",
    authoritative:
      "Cette traduction est fournie pour votre confort. Seule la version allemande fait foi.",
    authoritativeLink: "Lire la version allemande",
    imprintTitle: "Mentions légales",
    privacyTitle: "Confidentialité",
    termsTitle: "Conditions d’utilisation",
    supportTitle: "Assistance",
  },

  meta: {
    home: {
      title: "Molt — Tout ce qui vous coûte",
      description:
        "Molt réunit chaque abonnement, chaque mensualité et chaque contrat au même endroit. Scannez un reçu, fixez un budget par catégorie et voyez ce que coûte le mois prochain — sur iPhone.",
    },
    imprint: {
      title: "Mentions légales — Molt",
      description:
        "Identification du fournisseur selon le § 5 TMG pour l’application Molt.",
    },
    privacy: {
      title: "Confidentialité — Molt",
      description:
        "Quelles données Molt traite, où elles sont stockées et à quels services elles sont transmises.",
    },
    terms: {
      title: "Conditions d’utilisation — Molt",
      description:
        "Conditions générales d’utilisation de l’application Molt et de Molt Premium.",
    },
    support: {
      title: "Assistance — Molt",
      description:
        "Aide sur Molt : scan de reçus, abonnements, espaces, Premium et export de données.",
    },
  },
};

export default fr;
