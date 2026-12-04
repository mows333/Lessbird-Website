import Link from "next/link";
import type { LegalDoc } from "../types";

const supportFr: LegalDoc = {
  updated: "Décembre 2026",
  intro: (
    <p>
      Une question, un problème ou une idée ? Écrivez-nous à{" "}
      <a href="mailto:hello@dotiy.de">hello@dotiy.de</a> — nous répondons
      généralement sous quelques jours ouvrés. Il est utile d’indiquer votre
      appareil iOS, la version de l’application (en bas des réglages) et, si
      possible, une capture d’écran.
    </p>
  ),
  sections: [
    {
      id: "premium",
      title: "Que comprend Molt Premium ?",
      body: (
        <p>
          Le scan de reçus par IA, un nombre illimité d’abonnements, des
          analyses détaillées ainsi que l’export en PDF et CSV. Sans Premium,
          vous pouvez créer cinq abonnements et saisir vos dépenses à la main.
        </p>
      ),
    },
    {
      id: "scan",
      title: "Comment fonctionne le scan des reçus ?",
      body: (
        <>
          <p>
            Vous photographiez le reçu ; la reconnaissance de texte s’exécute
            d’abord directement sur votre appareil. Une IA associe ensuite le
            commerçant, le montant, la date et la TVA, et préremplit le
            formulaire. Vérifiez brièvement les valeurs avant d’enregistrer —
            une reconnaissance automatique peut se tromper.
          </p>
          <p>
            Si le service est momentanément indisponible, la reconnaissance
            locale prend le relais. Vous obtenez toujours un formulaire
            prérempli, simplement sans catégorie automatique.
          </p>
        </>
      ),
    },
    {
      id: "cancel",
      title: "J’ai résilié mon abonnement — pourquoi l’ai-je encore ?",
      body: (
        <p>
          Une résiliation met seulement fin à la reconduction. L’accès reste
          ouvert jusqu’à la fin de la période déjà payée. Les réglages vous
          indiquent combien de temps il reste.
        </p>
      ),
    },
    {
      id: "lifetime",
      title: "J’avais acheté Lessbird PRO en version Lifetime",
      body: (
        <p>
          Cet accès reste inchangé : abonnements illimités, analyses et export,
          de façon permanente et sans paiement supplémentaire. Le scan de reçus
          par IA est arrivé plus tard et fait partie de Molt Premium.
        </p>
      ),
    },
    {
      id: "data",
      title: "Où se trouvent mes données ?",
      body: (
        <p>
          Les abonnements, les dépenses et les réglages se trouvent dans une
          base de données à Francfort. Les images de reçus se trouvent dans
          votre iCloud privé, pas sur nos serveurs. Molt n’établit aucune
          connexion bancaire — tout est saisi ou scanné par vous. Les détails
          figurent dans la{" "}
          <Link href="/fr/legal/privacy">politique de confidentialité</Link>.
        </p>
      ),
    },
    {
      id: "export",
      title: "Exporter ses données ou supprimer son compte",
      body: (
        <p>
          Vous générez un export en PDF ou CSV dans l’application, sous Analyse.
          Pour supprimer votre compte et toutes ses données, écrivez-nous à{" "}
          <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
        </p>
      ),
    },
    {
      id: "rename",
      title: "Cette application ne s’appelait-elle pas Lessbird ?",
      body: (
        <p>
          Molt est le même service sous un nouveau nom. Vos données, votre
          compte et vos achats restent inchangés — vous n’avez rien à faire.
        </p>
      ),
    },
  ],
};

export default supportFr;
