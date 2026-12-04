import type { LegalDoc } from "../types";

const termsEn: LegalDoc = {
  updated: "December 2026",
  sections: [
    {
      id: "scope",
      title: "§ 1 Scope & provider",
      body: (
        <>
          <p>
            (1) These terms and conditions govern the contractual relationship
            between Mohammad Al Masalmeh (the “provider”) and the users of the
            app “Molt” (formerly “Lessbird”).
          </p>
          <p>
            (2) By installing and using the app you accept these terms.
            Deviating terms of the user are not recognised unless the provider
            expressly agrees to their application.
          </p>
        </>
      ),
    },
    {
      id: "service",
      title: "§ 2 Subject matter & scope of functions",
      body: (
        <>
          <p>
            (1) “Molt” is software for recording and managing personal fixed
            costs, subscriptions and expenses. The app offers cost analysis,
            reminders for cancellation deadlines, category budgets, export and
            synchronisation between devices.
          </p>
          <p>
            (2) <strong>Account &amp; synchronisation.</strong> To synchronise
            data between devices and store it permanently, a user account via
            “Sign in with Apple” is required.
          </p>
          <p>
            (3) <strong>Receipt scanning.</strong> The app can read till
            receipts and invoices. The receipt image and the recognised text are
            transmitted to Google’s Gemini interface (details in the privacy
            policy). The recognised values are <strong>suggestions</strong>:
            automated recognition can assign merchant, amounts, date or VAT
            incorrectly. The user is obliged to check the adopted values before
            saving.
          </p>
          <p>
            (4) <strong>Third-party content.</strong> The app loads logos and
            links for the managed subscriptions automatically through
            third-party interfaces (e.g. Clearbit, Google). The provider gives
            no warranty for the accuracy, timeliness or availability of this
            external content, such as incorrect logos or outdated cancellation
            links.
          </p>
          <p>
            (5) <strong>Availability.</strong> The provider endeavours to keep
            the cloud services permanently available but cannot rule out
            downtime due to maintenance, server faults or disruptions at
            integrated third parties. If AI recognition fails, manual entry
            remains available.
          </p>
        </>
      ),
    },
    {
      id: "licence",
      title: "§ 3 Rights of use",
      body: (
        <>
          <p>
            (1) For the duration of the contractual relationship the provider
            grants the user a simple, non-exclusive, non-transferable and
            non-sublicensable right to use the app on the devices they use, for
            private purposes. Use within the user’s own business to manage their
            own costs remains permitted.
          </p>
          <p>
            (2) All rights in the app, its source code, its design, the
            trademarks and the content remain with the provider or the
            respective rights holders. No rights beyond the above are granted.
          </p>
          <p>
            (3) The user shall not reverse engineer, decompile or disassemble
            the app, unless mandatory law (in particular §§ 69d, 69e UrhG)
            permits it. Reproduction, rental, lending and transfer to third
            parties are prohibited.
          </p>
        </>
      ),
    },
    {
      id: "prohibited",
      title: "§ 4 Prohibited use",
      body: (
        <>
          <p>The user is in particular prohibited from:</p>
          <ul>
            <li>
              accessing the provider’s services in an automated way, for example
              through scripts, bots or scrapers, and any use going beyond the
              intended purpose;
            </li>
            <li>
              circumventing technical restrictions, in particular the limits of
              the free version and the usage limits of receipt scanning;
            </li>
            <li>
              entering unlawful or offensive content or content infringing third
              party rights, including in free-text fields such as notes;
            </li>
            <li>
              acts that impair the availability, security or integrity of the
              services, and attempts to access other users’ data.
            </li>
          </ul>
          <p>
            In the event of a serious or repeated breach, the provider may
            restrict or terminate access in accordance with § 8.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "§ 5 Costs, in-app purchases & contract term",
      body: (
        <>
          <p>
            (1) <strong>Free version.</strong> The app is free in its basic
            version. In that version the scope is limited: up to{" "}
            <strong>five subscriptions</strong> can be created; advanced
            analytics, export and receipt scanning are not available.
          </p>
          <p>
            (2) <strong>Molt Premium.</strong> The extended scope — unlimited
            subscriptions, AI receipt scanning, analytics and export — can be
            unlocked for a fee. The purchase is handled through the Apple App
            Store.
          </p>
          <p>
            (3) <strong>Subscriptions.</strong> When a subscription (monthly or
            yearly) is taken out, the contract renews automatically for the
            respective term unless it is cancelled in the Apple ID settings at
            least 24 hours before the end of the current period. After
            cancellation, access remains until the end of the period already
            paid for.
          </p>
          <p>
            (4) <strong>Former products.</strong> The previously offered
            products “Lessbird PRO” with a three-month term and the “Lifetime”
            access are <strong>no longer offered for sale</strong>. Access
            already purchased remains valid unchanged.
          </p>
          <p>
            (5) <strong>Scope of Lifetime access.</strong> The “Lifetime”
            purchase grants unlimited access in time to the scope of functions
            that was the subject of the offer at the time of purchase — namely
            unlimited subscriptions, advanced analytics and export. Features
            added later and charged separately, in particular AI receipt
            scanning, are <strong>not included</strong> and remain reserved for
            Molt Premium.
          </p>
        </>
      ),
    },
    {
      id: "withdrawal",
      title: "§ 6 Right of withdrawal",
      body: (
        <p>
          As the purchase and download take place through the Apple App Store,
          the right of withdrawal and any reversal are governed exclusively by
          the terms of Apple Distribution International. The provider has no
          direct access to payment data and generally cannot issue refunds
          independently. You request a refund through Apple’s support page for
          your purchases.
        </p>
      ),
    },
    {
      id: "duties",
      title: "§ 7 User obligations",
      body: (
        <>
          <p>
            (1) The user is responsible for the accuracy of the data entered and
            of the data adopted from a receipt (prices, amounts, cancellation
            dates).
          </p>
          <p>
            (2) The user is obliged to protect their credentials (Apple ID,
            device passcode, biometrics) from third-party access. Using the app
            with Face ID or Touch ID is at the user’s own risk.
          </p>
          <p>
            (3) The user decides which receipts to scan. Particularly sensitive
            documents should not be transmitted; manual entry is available in
            those cases.
          </p>
        </>
      ),
    },
    {
      id: "account",
      title: "§ 8 Account, term and termination",
      body: (
        <>
          <p>
            (1) The relationship covering the free version runs for an
            indefinite period and may be ended by the user at any time without
            notice, by requesting deletion of their account or uninstalling the
            app. Account deletion is possible via{" "}
            <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
          </p>
          <p>
            (2) The provider may terminate the relationship in text form with 30
            days’ notice to the end of a month, for instance if the service is
            discontinued. The right to terminate for cause — in particular upon
            a serious breach of § 4 — remains unaffected.
          </p>
          <p>
            (3) Upon termination the account and the associated data are
            deleted. Users are advised to create a PDF or CSV export
            beforehand. If the relationship ends through a termination by the
            provider for which the user is not responsible, the provider
            refunds the share of any fee already paid that relates to the unused
            remaining term, as far as the handling through the App Store allows
            it.
          </p>
        </>
      ),
    },
    {
      id: "minors",
      title: "§ 9 Minimum age",
      body: (
        <p>
          Using the app requires a minimum age of 16. Minors may only use the
          app with the consent of a parent or guardian and may only purchase
          paid features with their approval.
        </p>
      ),
    },
    {
      id: "liability",
      title: "§ 10 Liability",
      body: (
        <>
          <p>
            (1) <strong>No financial advice.</strong> The app is a tool for
            keeping an overview. The calculated totals, remaining terms and
            cancellation deadlines are based on the user’s entries. The provider
            is not liable for financial loss arising from missed cancellation
            deadlines, incorrect calculations, faulty reminders or inaccurate
            automatic receipt recognition.
          </p>
          <p>
            (2) The provider is liable without limitation for intent and gross
            negligence. In the case of slight negligence the provider is liable
            only for the breach of material contractual obligations (cardinal
            obligations), limited to the foreseeable damage typical for this
            type of contract.
          </p>
          <p>
            (3) Liability under the German Product Liability Act and for damage
            resulting from injury to life, body or health remains unaffected.
          </p>
          <p>
            (4) <strong>Data loss.</strong> Despite regular cloud storage, users
            are advised to document important contract data outside the app as
            well.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: "§ 11 Changes to these terms & updates",
      body: (
        <>
          <p>
            (1) The provider reserves the right to amend these terms where this
            is necessary for valid reasons (e.g. changes in the law, new app
            features). The user will be informed of a change in text form or in
            the app; if they do not object within six weeks, the change is
            deemed accepted. The notification will point this out separately.
          </p>
          <p>
            (2) The provider is entitled to change, extend or restrict the scope
            of the app through updates, provided this is reasonable for the
            user. Access already purchased remains in place in its respective
            scope under § 5.
          </p>
        </>
      ),
    },
    {
      id: "final",
      title: "§ 12 Final provisions",
      body: (
        <>
          <p>
            (1) The law of the Federal Republic of Germany applies, excluding
            the UN Convention on Contracts for the International Sale of Goods.
            Mandatory consumer protection provisions of the state in which the
            user has their habitual residence remain unaffected.
          </p>
          <p>
            (2) If the user is a merchant, a legal entity under public law or a
            special fund under public law, the place of jurisdiction is
            Düsseldorf. For consumers, the statutory places of jurisdiction
            apply.
          </p>
          <p>
            (3) <strong>Consumer dispute resolution.</strong> The provider is
            neither willing nor obliged to take part in dispute resolution
            proceedings before a consumer arbitration board. The European
            Commission’s platform for online dispute resolution is linked in the
            imprint.
          </p>
          <p>
            (4) Should individual provisions of these terms be invalid, the
            validity of the remaining provisions remains unaffected.
          </p>
        </>
      ),
    },
  ],
};

export default termsEn;
