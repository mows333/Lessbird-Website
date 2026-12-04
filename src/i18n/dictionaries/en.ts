/**
 * Englisch ist die Quelle: dieses Objekt definiert den Typ `Dictionary`,
 * die anderen drei Sprachen müssen ihn erfüllen. Fehlt ein Schlüssel,
 * meldet TypeScript das beim Bauen.
 *
 * Die Schlagzeilen stammen aus Tools/SCREENSHOT_TEXTE.md im App-Repo —
 * Website und App Store sprechen damit dieselbe Sprache.
 */
const en = {
  locale: "en",
  localeName: "English",

  nav: {
    features: "Features",
    pricing: "Pricing",
    support: "Support",
    download: "Download",
    language: "Language",
  },

  hero: {
    headline: "Every bill.\nOne number.",
    body: "Subscriptions, instalments and contracts in one place.",
    primary: "Download App",
    secondary: "See Features",
    meta: ["Subscriptions · Instalments · Receipts", "iPhone · free to start", "Scroll"],
  },

  showcase: {
    eyebrow: "The app",
    title: "Everything in\none place.",
  },

  numbers: {
    eyebrow: "In short",
    rows: [
      { label: "Languages", value: "4" },
      { label: "Contracts for free", value: "5" },
      { label: "Premium per year", value: "29,99 €" },
      { label: "Bank access", value: "None" },
    ],
  },

  features: {
    eyebrow: "Features",
    title: "Built for the\nsubscription jungle.",
    cards: [
      {
        label: "Contracts",
        title: "Cancel before it costs you.",
        blurb: "Molt knows every notice period and reminds you in time.",
        shot: "subscriptions",
        alt: "The contracts list in Molt",
      },
      {
        label: "Expenses",
        title: "Snap it, don’t type it.",
        blurb: "Scan a receipt — amount, merchant and category filled in.",
        shot: "expenses",
        alt: "The expenses screen in Molt",
      },
      {
        label: "History",
        title: "What was, what’s coming.",
        blurb: "Every payment month by month — tomorrow’s included.",
        shot: "history",
        alt: "The history screen in Molt",
      },
      {
        label: "Analytics",
        title: "See where your money goes.",
        blurb: "Categories, trends and your priciest habits at a glance.",
        shot: "analytics",
        alt: "The analytics screen in Molt",
      },
      {
        label: "Budgets",
        title: "Your limit, your rules.",
        blurb: "A budget per category. Molt warns you before it gets tight.",
        shot: "budget",
        alt: "Category budgets in Molt",
      },
    ],
    traits: [
      { title: "No bank connection", detail: "Every entry stays manual and yours." },
      {
        title: "Logos fill themselves in",
        detail: "Services are recognised as you type.",
      },
      { title: "Synced everywhere", detail: "Sign in with Apple, on all devices." },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Free to start.\nOne upgrade.",
    includedTitle: "Every plan includes",
    included: [
      "Receipt scanning with AI — merchant, amount, date and VAT",
      "Unlimited subscriptions (5 are free)",
      "Detailed statistics & spending analytics",
      "PDF and CSV export for Excel or your accountant",
    ],
    note: "The plans differ only in how long you commit. Molt itself is free to start, and every purchase runs through the App Store.",
    chooseLabel: "Choose a Molt Premium plan",
    youPay: "You pay",
    cta: "Get",
    plans: [
      {
        id: "month",
        name: "1 Month",
        price: "3,99 €",
        cadence: "per month",
        perMonth: "3,99 € / month",
        angle: "Cancel any time — good for trying Premium out.",
        badge: null as string | null,
      },
      {
        id: "year",
        name: "1 Year",
        price: "29,99 €",
        cadence: "per year",
        perMonth: "2,50 € / month",
        angle: "Costs 37% less per month than paying monthly.",
        badge: "Best value" as string | null,
      },
    ],
  },

  cta: {
    title: "Stop losing track\nof your subscriptions.",
    body: "Molt is free to start. Add your first five subscriptions in minutes and see exactly what next month costs.",
    primary: "Download App",
    secondary: "See Pricing",
  },

  footer: {
    tagline: "Your intelligent companion in the subscription jungle.",
    product: "Product",
    legalCol: "Legal",
    supportCol: "Support",
    imprint: "Imprint",
    privacy: "Privacy",
    terms: "Terms",
    support: "Help centre",
    cookieSettings: "Cookie settings",
    rights: "Molt — a Dotiy product. All rights reserved.",
    location: "Dotiy · Düsseldorf, Germany",
  },

  legal: {
    updated: "Last updated",
    contents: "Contents",
    back: "Molt",
    authoritative:
      "This is a translation for convenience. The German version is the legally binding one.",
    authoritativeLink: "Read the German version",
    imprintTitle: "Imprint",
    privacyTitle: "Privacy",
    termsTitle: "Terms of use",
    supportTitle: "Support",
  },

  meta: {
    home: {
      title: "Molt — Every bill. One number.",
      description:
        "Molt keeps every subscription, instalment and contract in one place. Scan a receipt, set a budget per category, and see what next month costs — on iPhone.",
    },
    imprint: {
      title: "Imprint — Molt",
      description: "Provider identification under § 5 TMG for the app Molt.",
    },
    privacy: {
      title: "Privacy — Molt",
      description:
        "What data Molt processes, where it is stored and which services receive it.",
    },
    terms: {
      title: "Terms of use — Molt",
      description:
        "Terms and conditions for using the app Molt and Molt Premium.",
    },
    support: {
      title: "Support — Molt",
      description:
        "Help with Molt: receipt scanning, subscriptions, spaces, Premium and data export.",
    },
  },
};

/**
 * Bewusst ohne `as const`: so weitet TypeScript die Zeichenketten zu `string`,
 * und de/fr/it können denselben Typ mit eigenen Texten erfüllen. Fehlt ein
 * Schlüssel oder ist er falsch geschrieben, bricht der Build.
 */
export type Dictionary = typeof en;

export default en;
