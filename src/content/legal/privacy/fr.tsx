import type { LegalDoc } from "../types";

const privacyFr: LegalDoc = {
  updated: "Décembre 2026",
  sections: [
    {
      id: "general",
      title: "I. Informations générales et responsable du traitement",
      body: (
        <>
          <p>
            Nous vous remercions de l’intérêt que vous portez à notre
            application « Molt » (anciennement « Lessbird »). La protection de
            vos données personnelles nous tient à cœur. Nous traitons vos
            données à caractère personnel de manière confidentielle,
            conformément aux dispositions légales en matière de protection des
            données et à la présente politique de confidentialité.
          </p>
          <p>
            <strong>Responsable du traitement</strong>
            <br />
            Mohammad Al Masalmeh
            <br />
            Capitostraße 35, 40597 Düsseldorf, Allemagne
            <br />
            E-mail : <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>
          </p>
          <p>
            La désignation d’un délégué à la protection des données n’est pas
            légalement requise. Veuillez adresser vos demandes relatives à la
            protection des données directement à l’adresse ci-dessus.
          </p>
        </>
      ),
    },
    {
      id: "app-data",
      title: "II. Collecte et utilisation des données dans l’application",
      body: (
        <>
          <p>
            <strong>
              1. Inscription et connexion (« Sign in with Apple »)
            </strong>
            <br />
            Vous vous connectez à notre application avec votre identifiant
            Apple. Le fournisseur est Apple Inc., One Apple Park Way, Cupertino,
            CA 95014, États-Unis. Selon vos réglages, Apple nous transmet un
            identifiant utilisateur unique et propre à l’application, votre
            adresse e-mail (ou une adresse relais générée par Apple) ainsi que
            votre nom, si vous le partagez. Ces données servent à créer votre
            compte et à synchroniser vos données entre plusieurs appareils.
            <br />
            Base légale : art. 6, § 1, point b du RGPD (exécution du contrat).
          </p>
          <p>
            <strong>2. Conservation des données de contenu</strong>
            <br />
            Pour que l’application remplisse son rôle, nous enregistrons sur nos
            serveurs les données que vous saisissez. Cela comprend :
          </p>
          <ul>
            <li>
              le nom des services souscrits, les prix et les cycles de paiement
            </li>
            <li>
              les dépenses avec commerçant, montant, date, catégorie, TVA,
              numéro de reçu et notes
            </li>
            <li>les catégories, les espaces et les budgets par catégorie</li>
            <li>
              les réglages de rappel, les budgets et les réglages de devise
            </li>
          </ul>
          <p>
            Ces données sont rattachées à votre identifiant utilisateur et
            accessibles à vous seul après connexion. La séparation est imposée
            au niveau de la base de données par le Row Level Security.
          </p>
          <p>
            <strong>3. Hébergement et backend (Supabase)</strong>
            <br />
            Pour le stockage des données et l’authentification, nous utilisons
            les services de Supabase Inc., 970 Folsom St, San Francisco, CA
            94107, États-Unis. Les données sont physiquement stockées sur des
            serveurs d’Amazon Web Services (AWS) à{" "}
            <strong>Francfort, Allemagne (eu-central-1)</strong>. Un accès
            technique depuis les États-Unis pour des besoins d’assistance ne
            peut toutefois pas être totalement exclu. Le transfert vers les
            États-Unis repose sur les clauses contractuelles types de la
            Commission européenne.
          </p>
        </>
      ),
    },
    {
      id: "scan",
      title: "III. Scan des reçus par intelligence artificielle",
      body: (
        <>
          <p>
            Molt peut lire des tickets de caisse et des factures. Le processus
            se déroule en deux temps :
          </p>
          <p>
            <strong>1. Reconnaissance de texte sur l’appareil.</strong> Apple
            Vision lit d’abord le texte de la photo — exclusivement en local sur
            votre appareil. Ce traitement ne quitte pas l’appareil.
          </p>
          <p>
            <strong>2. Interprétation par l’API Gemini.</strong> Ensuite,{" "}
            <strong>l’image du reçu et le texte reconnu</strong> sont transmis à
            notre fonction serveur chez Supabase (Francfort), puis de là à
            l’interface Gemini de Google, afin d’associer commerçant, montant,
            date et taux de TVA. Le fournisseur est Google Ireland Limited,
            Gordon House, Barrow Street, Dublin 4, Irlande ; le traitement peut
            également avoir lieu hors de l’UE.
          </p>
          <p>
            Nous ne conservons pas sur nos serveurs les images de reçus
            transmises. Seul le nombre de vos requêtes par jour est enregistré,
            afin d’appliquer une limite d’utilisation.
          </p>
          <p>
            <strong>Remarque :</strong> un reçu peut contenir des informations
            sensibles. Le scan est facultatif — les dépenses peuvent à tout
            moment être saisies entièrement à la main. Dans ce cas, aucune
            transmission n’a lieu vers Google.
            <br />
            Base légale : art. 6, § 1, point b du RGPD, le scan étant une
            fonction payante que vous avez demandée.
          </p>
        </>
      ),
    },
    {
      id: "icloud",
      title: "IV. Images de reçus dans iCloud",
      body: (
        <p>
          Les reçus photographiés sont déposés dans votre{" "}
          <strong>base iCloud privée (Apple CloudKit)</strong> et mis en cache
          localement sur l’appareil. Ils se trouvent donc dans votre propre
          compte Apple et non sur nos serveurs. Sans connexion à iCloud, les
          images restent exclusivement en local sur votre appareil. La politique
          de confidentialité d’Apple s’applique au traitement dans iCloud ; nous
          n’avons aucun accès à cet espace.
        </p>
      ),
    },
    {
      id: "third-parties",
      title: "V. Services et contenus de tiers",
      body: (
        <>
          <p>
            Pour que l’application reste confortable (logos automatiques, liens,
            suggestions de catégories), nous interrogeons des interfaces
            externes. Pour des raisons techniques, votre adresse IP est alors
            transmise au fournisseur concerné.
          </p>
          <p>
            <strong>
              1. Clearbit (recherche de logos et saisie assistée)
            </strong>
            <br />
            Pour afficher automatiquement les logos et liens de sites adéquats,
            nous utilisons l’API de Clearbit (un service de HubSpot, Inc., 25
            First Street, 2nd Floor, Cambridge, MA 02141, États-Unis). Sont
            transmis le terme recherché (p. ex. « Netflix ») et votre adresse
            IP.
            <br />
            Base légale : art. 6, § 1, point f du RGPD (intérêt légitime à une
            présentation conviviale).
          </p>
          <p>
            <strong>2. Services Google (favicon, recherche, Gemini)</strong>
            <br />
            Pour charger les logos, générer des liens de recherche de
            résiliation et déterminer le domaine correspondant, nous utilisons
            des services de Google Ireland Limited, Gordon House, Barrow Street,
            Dublin 4, Irlande. Sont transmis le nom ou le domaine concerné ainsi
            que votre adresse IP — aucun montant et aucune donnée bancaire.
            <br />
            Base légale : art. 6, § 1, point f du RGPD (intérêt légitime au bon
            fonctionnement).
          </p>
        </>
      ),
    },
    {
      id: "device",
      title: "VI. Fonctions locales sur votre appareil",
      body: (
        <>
          <p>
            <strong>1. Face ID / Touch ID</strong>
            <br />
            Vous pouvez protéger l’application par biométrie, en option.
            L’authentification se fait exclusivement en local, via l’interface
            LocalAuthentication d’Apple. À aucun moment nous n’avons accès à vos
            données biométriques ; l’application apprend seulement du système
            d’exploitation si la vérification a réussi.
          </p>
          <p>
            <strong>2. Notifications</strong>
            <br />
            L’application envoie des rappels locaux pour les paiements à venir.
            Ils sont générés et programmés localement sur votre appareil. Aucune
            donnée n’est transmise à des serveurs push externes.
          </p>
        </>
      ),
    },
    {
      id: "purchases",
      title: "VII. Achats intégrés (App Store)",
      body: (
        <p>
          Lorsque vous achetez « Molt Premium », le paiement est traité
          intégralement par l’App Store d’Apple. Apple nous transmet uniquement
          l’information indiquant quel produit est actif et quand il prend fin,
          afin de débloquer les fonctions. Nous n’avons aucun accès à vos
          données de carte bancaire ni à vos coordonnées bancaires.
        </p>
      ),
    },
    {
      id: "recipients",
      title: "VIII. Aperçu des destinataires",
      body: (
        <>
          <p>
            Les prestataires suivants sont susceptibles de recevoir des données
            à caractère personnel dans le cadre des fonctions décrites ci-dessus
            :
          </p>
          <dl>
            <div>
              <dt>Supabase Inc. (États-Unis), serveurs à Francfort</dt>
              <dd>
                Base de données et connexion. Sous-traitant ; transfert vers les
                États-Unis sur la base des clauses contractuelles types.
              </dd>
            </div>
            <div>
              <dt>Google Ireland Limited (Irlande)</dt>
              <dd>
                Gemini pour le scan des reçus, services de favicon et de
                recherche pour les logos et les liens de résiliation. Le
                traitement peut aussi avoir lieu hors de l’UE.
              </dd>
            </div>
            <div>
              <dt>HubSpot, Inc. / Clearbit (États-Unis)</dt>
              <dd>
                Recherche de logo et de domaine lors de la création d’un
                contrat.
              </dd>
            </div>
            <div>
              <dt>
                Apple Inc. (États-Unis) et Apple Distribution International
                (Irlande)
              </dt>
              <dd>
                Connexion avec Apple, stockage iCloud des images de reçus,
                traitement des achats intégrés.
              </dd>
            </div>
            <div>
              <dt>Cloudflare, Inc. (États-Unis)</dt>
              <dd>Diffusion de ce site web.</dd>
            </div>
            <div>
              <dt>Usercentrics A/S (Danemark), « Cookiebot »</dt>
              <dd>Gestion du consentement sur ce site web.</dd>
            </div>
          </dl>
          <p>
            En dehors de cela, nous ne transmettons pas vos données. Aucune
            vente de données n’a lieu.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "IX. Durée de conservation",
      body: (
        <>
          <p>
            Nous ne conservons les données à caractère personnel que le temps
            nécessaire à la finalité concernée :
          </p>
          <ul>
            <li>
              <strong>Données de compte et de contenu</strong> (contrats,
              dépenses, catégories, budgets, réglages) : jusqu’à ce que vous
              supprimiez votre compte ou nous en demandiez la suppression. Après
              la suppression, les données sont effacées sans délai et au plus
              tard sous 30 jours.
            </li>
            <li>
              <strong>Compteur des requêtes de scan</strong> : 30 jours au
              maximum, puisqu’il ne sert qu’à appliquer la limite d’utilisation
              quotidienne.
            </li>
            <li>
              <strong>Images de reçus</strong> : exclusivement dans votre propre
              iCloud et en local sur votre appareil — la durée dépend donc de
              vous.
            </li>
            <li>
              <strong>Fichiers journaux de ce site web</strong> : en règle
              générale quelques jours, après quoi ils sont automatiquement
              supprimés ou anonymisés.
            </li>
            <li>
              <strong>Correspondance par e-mail</strong> : jusqu’au traitement
              définitif de votre demande, puis jusqu’à l’expiration des
              éventuels délais légaux de conservation.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "automated",
      title: "X. Aucune décision automatisée",
      body: (
        <p>
          Aucune prise de décision automatisée, y compris le profilage, au sens
          de l’art. 22 du RGPD n’a lieu. La reconnaissance des reçus ne fait que
          proposer des valeurs ; c’est vous qui décidez de les reprendre ou non.
          Aucun profil de solvabilité, de notation ou de publicité n’est
          constitué.
        </p>
      ),
    },
    {
      id: "minors",
      title: "XI. Mineurs",
      body: (
        <p>
          L’application ne s’adresse pas aux enfants. Elle ne devrait être
          utilisée que par des personnes âgées d’au moins 16 ans. Nous ne
          collectons pas sciemment de données concernant des enfants de moins de
          16 ans. Si nous apprenons qu’un compte a été créé sans le consentement
          requis des titulaires de l’autorité parentale, nous le supprimons
          ainsi que les données associées.
        </p>
      ),
    },
    {
      id: "rights",
      title: "XII. Vos droits",
      body: (
        <>
          <p>Le RGPD vous confère les droits suivants :</p>
          <ul>
            <li>
              <strong>Accès</strong> aux données à caractère personnel que nous
              traitons à votre sujet (art. 15 du RGPD)
            </li>
            <li>
              <strong>Rectification</strong> de données inexactes ou complément
              des données enregistrées (art. 16 du RGPD)
            </li>
            <li>
              <strong>Effacement</strong> de votre compte et de toutes les
              données associées (art. 17 du RGPD)
            </li>
            <li>
              <strong>Limitation</strong> du traitement,{" "}
              <strong>portabilité des données</strong> et{" "}
              <strong>opposition</strong> (art. 18, 20, 21 du RGPD)
            </li>
            <li>
              <strong>Retrait</strong> d’un consentement donné, avec effet pour
              l’avenir (art. 7, § 3 du RGPD)
            </li>
          </ul>
          <p>
            Vous générez un export de vos données en PDF ou CSV directement dans
            l’application. Pour toute demande relative à la protection des
            données et pour la suppression de votre compte, écrivez à{" "}
            <a href="mailto:hello@dotiy.de">hello@dotiy.de</a>.
          </p>
          <p>
            <strong>Droit de réclamation (art. 77 du RGPD).</strong> Vous avez
            le droit d’introduire une réclamation auprès d’une autorité de
            contrôle de la protection des données. L’autorité compétente pour
            nous est :
          </p>
          <p>
            Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen
            <br />
            Kavalleriestraße 2–4, 40213 Düsseldorf, Allemagne
            <br />
            <a href="https://www.ldi.nrw.de" target="_blank" rel="noreferrer">
              www.ldi.nrw.de
            </a>
          </p>
        </>
      ),
    },
    {
      id: "website",
      title: "XIII. Ce site web",
      body: (
        <>
          <p>
            <strong>1. Diffusion et fichiers journaux.</strong> Le site est
            diffusé via Cloudflare, Inc., 101 Townsend St, San Francisco, CA
            94107, États-Unis. Lors de la consultation sont traités, pour des
            raisons techniques, l’adresse IP, l’horodatage, l’adresse appelée,
            le volume de données transféré ainsi que des informations sur le
            navigateur et le système d’exploitation. Cela sert à un
            fonctionnement sûr et stable et à la défense contre les attaques.
            <br />
            Base légale : art. 6, § 1, point f du RGPD. Le transfert vers les
            États-Unis repose sur les clauses contractuelles types.
          </p>
          <p>
            <strong>2. Gestion du consentement (Cookiebot).</strong> Pour le
            recueil du consentement aux services facultatifs, nous utilisons
            « Cookiebot » d’Usercentrics A/S, Havnegade 39, 1058 Copenhague,
            Danemark. Un identifiant de consentement et votre adresse IP
            tronquée sont enregistrés afin de pouvoir prouver votre choix. Vous
            pouvez modifier vos réglages à tout moment via le lien en pied de
            page.
            <br />
            Base légale : art. 6, § 1, point c du RGPD (obligation légale de
            prouver le consentement) en liaison avec le § 25 TDDDG.
          </p>
          <p>
            <strong>3. Polices de caractères.</strong> La police « Satoshi »
            utilisée est chargée depuis notre propre serveur. Aucune{" "}
            <strong>connexion à un service de polices tiers</strong> n’a lieu et
            aucune adresse IP n’est transmise à des tiers à cette occasion.
          </p>
          <p>
            <strong>4. Aucun outil d’analyse.</strong> Nous n’utilisons sur ce
            site ni mesure d’audience, ni traçage, ni régie publicitaire.
          </p>
        </>
      ),
    },
  ],
};

export default privacyFr;
