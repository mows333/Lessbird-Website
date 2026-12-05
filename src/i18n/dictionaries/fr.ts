import type { Dictionary } from "./en";

/** Vouvoiement, comme dans l'app. Les textes de `alerts` reprennent mot
 *  pour mot les notifications de Lessbird/NotificationManager.swift. */
const fr: Dictionary = {
  locale: "fr",
  localeName: "Français",

  nav: {
    features: "Fonctions",
    security: "Confidentialité",
    support: "Aide",
    download: "Télécharger",
    language: "Langue",
  },

  hero: {
    eyebrow: "Abonnements · Mensualités · Contrats",
    headline: "Tout ce qui\nvous coûte.",
    body: "Molt rassemble tout ce qui part chaque mois — et vous prévient avant que cela ne coûte.",
    primary: "Télécharger",
    secondary: "Ce que fait Molt",
    meta: ["Sans accès bancaire", "iPhone uniquement", "Faites défiler"],
  },

  alerts: {
    eyebrow: "L'essentiel",
    title: "L'argent part rarement\nde votre plein gré.",
    body: "Il part parce qu'un essai gratuit arrive à terme, parce qu'un préavis passe, ou parce qu'une mensualité continue alors qu'elle est soldée. Molt vous le dit avant — dans ces termes exactement.",
    premiumLabel: "Premium",
    note: "Les alertes anticipées — fin d'essai et préavis — font partie de Molt Premium. Ce qui est prélevé aujourd'hui ou demain, Molt le signale toujours.",
    items: [
      {
        when: "La veille",
        title: "Fin de l'essai : Notion",
        body: "9,99 € seront prélevés demain. Résiliez maintenant si vous ne voulez pas payer.",
              premium: true,
      },
      {
        when: "Une semaine avant",
        title: "Préavis : salle de sport",
        body: "Le préavis se termine dans une semaine (3 mois).",
              premium: true,
      },
      {
        when: "La veille au soir",
        title: "Demain : 3 prélèvements",
        body: "47,80 € — Spotify, assurance habitation et d'autres.",
              premium: false,
      },
      {
        when: "Quand c'est fini",
        title: "Soldé : iPhone 15",
        body: "La dernière mensualité est passée — 41,60 € par mois se libèrent.",
              premium: false,
      },
    ],
  },

  features: {
    eyebrow: "Fonctions",
    title: "Quatre choses que\nMolt fait bien.",
    cards: [
      {
        label: "Contrats",
        title: "Tout ce qui part chaque mois.",
        blurb:
          "Abonnements, assurances, mensualités, loyer. Molt ramène chaque rythme au mois — l'abonnement annuel comme l'hebdomadaire.",
        shot: "subscriptions",
        alt: "La liste des contrats dans Molt",
      },
      {
        label: "Tickets",
        title: "Photographier plutôt que saisir.",
        blurb:
          "Commerçant, montant, date, TVA et catégorie sont lus directement sur le ticket. Il ne vous reste qu'un coup d'œil.",
        shot: "expenses",
        alt: "Les dépenses dans Molt",
      },
      {
        label: "Historique",
        title: "Le mois prochain est déjà là.",
        blurb:
          "Molt calcule chaque prélèvement à l'avance. Vous voyez ce qui arrive avant que cela n'arrive — et ce qui est vraiment parti l'an dernier.",
        shot: "history",
        alt: "L'historique dans Molt",
      },
      {
        label: "Analyse",
        title: "Où va vraiment l'argent.",
        blurb:
          "Par catégorie, par mois, par fournisseur. Les hausses de prix comptent à partir du jour où elles ont eu lieu : le printemps dernier garde les prix du printemps dernier.",
        shot: "analytics",
        alt: "L'analyse dans Molt",
      },
    ],
  },

  details: {
    eyebrow: "Et aussi",
    title: "Les détails qui\nfont la différence.",
    items: [
      {
        title: "Abonnements partagés",
        detail: "Netflix à quatre ? Molt ne compte que votre part.",
      },
      {
        title: "Paiement en plusieurs fois",
        detail: "Indiquez le nombre de mensualités — Molt sait quand ça s'arrête.",
      },
      {
        title: "Sept widgets",
        detail: "Sur l'écran d'accueil et sur l'écran verrouillé.",
      },
      {
        title: "Un budget par catégorie",
        detail: "Fixez une limite. Molt vous prévient avant que ça serre.",
      },
      {
        title: "Espaces",
        detail: "Perso et pro séparés, changés d'une seule touche.",
      },
      {
        title: "Export",
        detail: "PDF, CSV et calendrier — pour Excel, le comptable ou votre agenda.",
      },
      {
        title: "Verrouillage par Face ID",
        detail: "Même avec votre téléphone en main, personne ne voit vos chiffres.",
      },
      {
        title: "Logos automatiques",
        detail: "Molt reconnaît le service pendant la saisie et ajoute le logo.",
      },
      {
        title: "Quatre langues",
        detail: "Allemand, anglais, français et italien.",
      },
    ],
  },

  trust: {
    eyebrow: "Confidentialité",
    title: "Sans accès\nà votre compte.",
    body: "La plupart des applis de finances réclament d'abord vos identifiants bancaires. Molt ne les demande jamais, parce qu'il n'en a pas besoin. Vous saisissez ce que vous voulez — et rien d'autre.",
    points: [
      {
        title: "Aucun accès bancaire",
        detail: "Pas de numéro de compte, pas de code, pas de validation. Jamais.",
      },
      {
        title: "Serveurs à Francfort",
        detail: "Vos données restent en Allemagne, pas aux États-Unis.",
      },
      {
        title: "Connexion avec Apple",
        detail: "Sans donner votre adresse e-mail, si vous le souhaitez.",
      },
      {
        title: "Tickets dans votre iCloud",
        detail: "Les photos de vos tickets restent sur votre espace, pas sur le nôtre.",
      },
    ],
  },

  numbers: {
    eyebrow: "En bref",
    rows: [
      { label: "Langues", value: "4" },
      { label: "Widgets", value: "7" },
      { label: "Formats d'export", value: "3" },
      { label: "Accès bancaire", value: "aucun" },
    ],
  },

  cta: {
    title: "Savoir ce que\nle mois coûte.",
    body: "Molt démarre gratuitement. Saisissez vos premiers contrats en quelques minutes et voyez ce qui part vraiment chaque mois.",
    primary: "Télécharger",
  },

  footer: {
    tagline: "Votre repère dans la jungle des abonnements.",
    product: "Produit",
    legalCol: "Mentions légales",
    supportCol: "Aide",
    imprint: "Mentions légales",
    privacy: "Confidentialité",
    terms: "Conditions d'utilisation",
    support: "Centre d'aide",
    cookieSettings: "Préférences cookies",
    rights: "Molt — un produit Dotiy. Tous droits réservés.",
    location: "Dotiy · Düsseldorf, Allemagne",
  },

  legal: {
    updated: "Mise à jour",
    contents: "Sommaire",
    back: "Molt",
    authoritative:
      "Cette traduction est fournie par commodité. Seule la version allemande fait foi.",
    authoritativeLink: "Lire la version allemande",
    imprintTitle: "Mentions légales",
    privacyTitle: "Confidentialité",
    termsTitle: "Conditions d'utilisation",
    supportTitle: "Assistance",
  },

  meta: {
    home: {
      title: "Molt — Tout ce qui vous coûte.",
      description:
        "Molt vous prévient avant qu'un essai gratuit ne devienne payant, avant qu'un préavis n'expire et avant le prélèvement de demain. Abonnements, mensualités et tickets au même endroit — sans jamais toucher à votre compte bancaire.",
    },
    imprint: {
      title: "Mentions légales — Molt",
      description: "Informations sur l'éditeur de l'application Molt.",
    },
    privacy: {
      title: "Confidentialité — Molt",
      description:
        "Quelles données Molt traite, où elles sont stockées et quels services les reçoivent.",
    },
    terms: {
      title: "Conditions d'utilisation — Molt",
      description:
        "Conditions générales d'utilisation de l'application Molt et de Molt Premium.",
    },
    support: {
      title: "Assistance — Molt",
      description:
        "Aide sur Molt : scan de tickets, abonnements, espaces, Premium et export des données.",
    },
  },
};

export default fr;
