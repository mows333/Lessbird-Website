import Link from "next/link";
import type { LegalDoc } from "../types";

const supportEn: LegalDoc = {
  updated: "December 2026",
  intro: (
    <p>
      Questions, bugs or wishes? Write to{" "}
      <a href="mailto:hello@dotiy.de">hello@dotiy.de</a> — we usually reply
      within a few working days. It helps if you mention your iOS device, the
      app version (at the bottom of Settings) and, if possible, a screenshot.
    </p>
  ),
  sections: [
    {
      id: "premium",
      title: "What is included in Molt Premium?",
      body: (
        <p>
          AI receipt scanning, unlimited subscriptions, detailed analytics and
          export as PDF and CSV. Without Premium you can create five
          subscriptions and record expenses by hand.
        </p>
      ),
    },
    {
      id: "scan",
      title: "How does receipt scanning work?",
      body: (
        <>
          <p>
            You photograph the receipt; text recognition first runs directly on
            your device. An AI then matches merchant, amount, date and VAT and
            pre-fills the form. Please check the values briefly before you save
            — automatic recognition can get things wrong.
          </p>
          <p>
            If the service is unavailable, local text recognition steps in. You
            still get a filled-in form, just without an automatic category.
          </p>
        </>
      ),
    },
    {
      id: "cancel",
      title: "I cancelled my subscription — why do I still have it?",
      body: (
        <p>
          Cancelling only stops the renewal. Access remains until the end of the
          period you have already paid for. Settings shows you how long that
          still is.
        </p>
      ),
    },
    {
      id: "lifetime",
      title: "I bought Lessbird PRO as a Lifetime purchase",
      body: (
        <p>
          That access stays exactly as it was: unlimited subscriptions,
          analytics and export, permanently and with no further payment. AI
          receipt scanning came later and is part of Molt Premium.
        </p>
      ),
    },
    {
      id: "data",
      title: "Where is my data?",
      body: (
        <p>
          Subscriptions, expenses and settings live in a database in Frankfurt.
          Receipt images live in your private iCloud, not on our servers. Molt
          never connects to a bank account — everything is entered or scanned by
          you. The details are in the{" "}
          <Link href="/legal/privacy">privacy policy</Link>.
        </p>
      ),
    },
    {
      id: "export",
      title: "Exporting data or deleting your account",
      body: (
        <p>
          You create a PDF or CSV export in the app under Analytics. To delete
          your account together with all its data, write to{" "}
          <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
        </p>
      ),
    },
    {
      id: "rename",
      title: "Wasn’t this app called Lessbird?",
      body: (
        <p>
          Molt is the same service under a new name. Your data, your account and
          anything you purchased stay unchanged — you do not have to do
          anything.
        </p>
      ),
    },
  ],
};

export default supportEn;
