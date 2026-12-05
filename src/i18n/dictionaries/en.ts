/**
 * Englisch ist die Quelle: dieses Objekt definiert den Typ `Dictionary`,
 * die anderen drei Sprachen müssen ihn erfüllen. Fehlt ein Schlüssel,
 * meldet TypeScript das beim Bauen.
 *
 * Die Mitteilungstexte in `alerts` sind keine Werbung, sondern die echten
 * Meldungen aus Lessbird/NotificationManager.swift. Wenn sich dort etwas
 * ändert, muss es hier mitgehen.
 */
const en = {
  locale: "en",
  localeName: "English",

  nav: {
    features: "Features",
    security: "Privacy",
    support: "Support",
    download: "Download",
    language: "Language",
  },

  hero: {
    eyebrow: "Subscriptions · Instalments · Contracts",
    headline: "Every bill.\nOne number.",
    body: "Molt collects everything that leaves your account each month — and speaks up before it costs you.",
    primary: "Download free",
    secondary: "What Molt does",
    meta: ["No bank connection", "iPhone only", "Scroll"],
  },

  alerts: {
    eyebrow: "The point",
    title: "Money rarely leaves\non purpose.",
    body: "It leaves because a free trial runs out, a notice period slips past, or an instalment keeps going after it is paid off. Molt tells you first — in exactly these words.",
    premiumLabel: "Premium",
    note: "The advance warnings — trial ending and notice period — are part of Molt Premium. What is due today or tomorrow, Molt always tells you.",
    items: [
      {
        when: "One day before",
        title: "Trial ending: Notion",
        body: "9.99 € is due tomorrow. Cancel now if you don't want to pay.",
              premium: true,
      },
      {
        when: "One week before",
        title: "Notice period: Gym",
        body: "The notice period ends in one week (3 months).",
              premium: true,
      },
      {
        when: "The evening before",
        title: "Tomorrow: 3 payments",
        body: "47.80 € — Spotify, home insurance and more.",
              premium: false,
      },
      {
        when: "When it's over",
        title: "Paid off: iPhone 15",
        body: "The last instalment is through — 41.60 € a month is yours again.",
              premium: false,
      },
    ],
  },

  features: {
    eyebrow: "Features",
    title: "Four things\nMolt does well.",
    cards: [
      {
        label: "Contracts",
        title: "Everything that goes out each month.",
        blurb:
          "Subscriptions, insurance, instalments, rent. Molt converts every rhythm to a monthly figure — the yearly plan as readily as the weekly paper.",
        shot: "subscriptions",
        alt: "The contract list in Molt",
      },
      {
        label: "Receipts",
        title: "Photograph it instead of typing it.",
        blurb:
          "Merchant, amount, date, VAT and category are read straight off the receipt. All that's left for you is a glance.",
        shot: "expenses",
        alt: "The expense overview in Molt",
      },
      {
        label: "History",
        title: "Next month is already there.",
        blurb:
          "Molt works out every payment in advance. You see what's coming before it comes — and what really went out last year.",
        shot: "history",
        alt: "The history in Molt",
      },
      {
        label: "Analytics",
        title: "Where it actually goes.",
        blurb:
          "By category, by month, by provider. Price rises are counted from the day they happened, so last spring still shows last spring's prices.",
        shot: "analytics",
        alt: "The analytics in Molt",
      },
    ],
  },

  details: {
    eyebrow: "And then",
    title: "The small things\nthat make the difference.",
    items: [
      {
        title: "Shared subscriptions",
        detail: "Netflix split four ways? Molt only counts your share.",
      },
      {
        title: "Instalments",
        detail: "Enter the number of payments — Molt knows when it ends.",
      },
      {
        title: "Seven widgets",
        detail: "On the home screen and on the lock screen.",
      },
      {
        title: "A budget per category",
        detail: "Set a limit. Molt speaks up before it gets tight.",
      },
      {
        title: "Spaces",
        detail: "Private and business kept apart, switched with one tap.",
      },
      {
        title: "Export",
        detail: "PDF, CSV and calendar — for Excel, your accountant or your own diary.",
      },
      {
        title: "Lock it with Face ID",
        detail: "Whoever holds your phone still doesn't see your numbers.",
      },
      {
        title: "Logos fill themselves in",
        detail: "Molt recognises the service as you type and fetches the logo.",
      },
      {
        title: "Four languages",
        detail: "German, English, French and Italian.",
      },
    ],
  },

  trust: {
    eyebrow: "Privacy",
    title: "No access\nto your account.",
    body: "Most money apps want your banking credentials first. Molt never asks, because it doesn't need them. You enter what you want to enter — and nothing else.",
    points: [
      {
        title: "No bank connection",
        detail: "No account number, no PIN, no one-time codes. Ever.",
      },
      {
        title: "Servers in Frankfurt",
        detail: "Your data sits in Germany, not in the United States.",
      },
      {
        title: "Sign in with Apple",
        detail: "Without handing over your email address, if you prefer.",
      },
      {
        title: "Receipts stay in your iCloud",
        detail: "The photos of your receipts live in your own storage, not ours.",
      },
    ],
  },

  numbers: {
    eyebrow: "In short",
    rows: [
      { label: "Languages", value: "4" },
      { label: "Widgets", value: "7" },
      { label: "Export formats", value: "3" },
      { label: "Bank access", value: "none" },
    ],
  },

  cta: {
    title: "Know what the month\ncosts you.",
    body: "Molt starts free. Enter your first contracts in a few minutes and see what really goes out every month.",
    primary: "Download free",
  },

  footer: {
    tagline: "Your companion in the subscription jungle.",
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
        "Molt warns you before a free trial charges you, before a notice period runs out and before tomorrow's payments land. Subscriptions, instalments and receipts in one place — without ever touching your bank account.",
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
