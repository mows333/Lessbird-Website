import type { LegalDoc } from "../types";

const imprintEn: LegalDoc = {
  updated: "December 2026",
  sections: [
    {
      id: "provider",
      title: "Information pursuant to § 5 TMG",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35
          <br />
          40597 Düsseldorf
          <br />
          Germany
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      body: (
        <p>
          Phone: +49 176 70500118
          <br />
          Email: <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
        </p>
      ),
    },
    {
      id: "scope",
      title: "Field of activity",
      body: (
        <>
          <p>
            Graphic and product design, web design, branding, and the
            development and distribution of software. Molt is a Dotiy product.
          </p>
          <p>
            Small business within the meaning of § 19 UStG — no value added tax
            is shown.
          </p>
        </>
      ),
    },
    {
      id: "responsible",
      title: "Responsible for the content under § 18 (2) MStV",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35, 40597 Düsseldorf, Germany
        </p>
      ),
    },
    {
      id: "dispute",
      title: "EU dispute resolution",
      body: (
        <>
          <p>
            The European Commission provides a platform for online dispute
            resolution:{" "}
            <a
              href="https://consumer-redress.ec.europa.eu"
              target="_blank"
              rel="noreferrer"
            >
              consumer-redress.ec.europa.eu
            </a>
            . Our email address is stated above.
          </p>
          <p>
            We are neither willing nor obliged to take part in dispute
            resolution proceedings before a consumer arbitration board.
          </p>
        </>
      ),
    },
    {
      id: "liability",
      title: "Liability for content and links",
      body: (
        <p>
          The content of these pages was created with care. We cannot, however,
          guarantee that it is accurate, complete or up to date. The provider of
          a linked external page is always responsible for its content.
        </p>
      ),
    },
  ],
};

export default imprintEn;
