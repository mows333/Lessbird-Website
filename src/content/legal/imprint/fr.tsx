import type { LegalDoc } from "../types";

const imprintFr: LegalDoc = {
  updated: "Décembre 2026",
  sections: [
    {
      id: "provider",
      title: "Informations selon le § 5 TMG",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35
          <br />
          40597 Düsseldorf
          <br />
          Allemagne
        </p>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      body: (
        <p>
          Téléphone : +49 176 70500118
          <br />
          E-mail : <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
        </p>
      ),
    },
    {
      id: "scope",
      title: "Domaine d’activité",
      body: (
        <>
          <p>
            Design graphique et produit, conception web, image de marque, ainsi
            que développement et distribution de logiciels. Molt est un produit
            Dotiy.
          </p>
          <p>
            Micro-entreprise au sens du § 19 UStG — la taxe sur la valeur
            ajoutée n’est pas facturée.
          </p>
        </>
      ),
    },
    {
      id: "responsible",
      title: "Responsable du contenu selon le § 18 al. 2 MStV",
      body: (
        <p>
          Mohammad Al Masalmeh
          <br />
          Capitostraße 35, 40597 Düsseldorf, Allemagne
        </p>
      ),
    },
    {
      id: "dispute",
      title: "Règlement des litiges dans l’UE",
      body: (
        <>
          <p>
            La Commission européenne met à disposition une plateforme de
            règlement en ligne des litiges :{" "}
            <a
              href="https://consumer-redress.ec.europa.eu"
              target="_blank"
              rel="noreferrer"
            >
              consumer-redress.ec.europa.eu
            </a>
            . Notre adresse e-mail figure ci-dessus.
          </p>
          <p>
            Nous ne sommes ni disposés ni tenus de participer à une procédure de
            règlement des litiges devant un organisme de médiation de la
            consommation.
          </p>
        </>
      ),
    },
    {
      id: "liability",
      title: "Responsabilité pour les contenus et les liens",
      body: (
        <p>
          Les contenus de ces pages ont été élaborés avec soin. Nous ne pouvons
          toutefois pas garantir leur exactitude, leur exhaustivité ni leur
          actualité. Le fournisseur d’une page externe liée reste toujours
          responsable de son contenu.
        </p>
      ),
    },
  ],
};

export default imprintFr;
