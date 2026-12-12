/* Privacy policy and terms of use (EN / FR).
   Edit CONTACT and EFFECTIVE below if they change. */

const CONTACT = 'support@plexai.ca';
const EFFECTIVE = { en: 'December 12, 2026', fr: '12 décembre 2026' };

export const LEGAL_PATHS = {
  privacy: { en: '/privacy-policy', fr: '/politique-de-confidentialite' },
  terms: { en: '/terms-of-use', fr: '/conditions-utilisation' },
};

const Mail = () => <a href={`mailto:${CONTACT}`}>{CONTACT}</a>;

/* Each section: [heading, blocks]; a block is a string (paragraph) or an array (bullet list).
   A bullet that is [label, text] renders as "label: text". */
const DOCS = {
  privacy: {
    en: {
      title: 'Privacy policy',
      intro: 'PlexAi, a product of Ciftron, collects personal information when you visit plexai.ca, fill in one of our forms or use the PlexAi app. This policy explains what we collect, why, who we share it with, how long we keep it and the rights you have under Quebec’s Act respecting the protection of personal information in the private sector (Law 25) and Canada’s PIPEDA.',
      sections: [
        ['Person in charge of personal information', [
          'Our person in charge of the protection of personal information oversees how we handle your information and answers your requests.',
          ['Title: Person in charge of the protection of personal information, PlexAi', ['Contact', 'MAIL']],
        ]],
        ['1. What we collect', [
          'Information you give us:',
          [
            ['Contact and demo requests', 'name, email, phone number, the markets you invest in and any message you send through our forms.'],
            ['Your account', 'name, email, password (stored encrypted) and your plan.'],
            ['Your analyses', 'the properties, searches, saved criteria and financing assumptions (down payment, rate, rents, expenses) you enter.'],
            ['Your messages', 'the content of emails, texts or calls you exchange with our team.'],
          ],
          'Information collected automatically:',
          [
            ['Payment', 'processed by our payment provider. We never see or store your full card number.'],
            ['Technical data', 'IP address, device and browser type, pages visited and dates of access, used to run and secure the service.'],
            ['Preferences', 'your language and light or dark theme, stored in your browser.'],
          ],
          'We do not collect information about children, and the service is not intended for people under 18.',
        ]],
        ['2. Why we use it', [
          [
            'To give you access to PlexAi and operate its features (search, scoring, deep analysis, alerts).',
            'To respond to your demo or access request and set up your account.',
            'To manage your subscription and payments.',
            'To send you service messages about your account, alerts and changes to these documents.',
            'To send you news and offers, only if you agreed to it. You can unsubscribe at any time.',
            'To secure the service, prevent fraud and fix problems.',
            'To meet our legal and accounting obligations.',
          ],
          'We only use your information for these purposes, or for a compatible purpose the law allows. We do not sell your personal information.',
        ]],
        ['3. Who we share it with', [
          'We share information with service providers who help us run PlexAi, only for the purposes above and under contracts that require them to protect it:',
          [
            'website and application hosting, database and authentication;',
            'our CRM and form tools, which receive the information you enter in our forms;',
            'email and text-message delivery;',
            'payment processing;',
            'mapping and imagery services (for example satellite and street views of a property);',
            'artificial-intelligence services that help generate verdicts and analyses.',
          ],
          'Some of these providers are located outside Quebec, including in the United States. Your information may therefore be transferred and stored outside Quebec. Before any such transfer, we assess whether the information will receive adequate protection.',
          'We may also disclose information if the law requires it, or to a buyer if PlexAi or Ciftron is sold, subject to this policy.',
        ]],
        ['4. How long we keep it', [
          'We keep your information only as long as needed for the purposes above: for the life of your account, then for the period required to meet our legal obligations (for example, tax records). Demo and contact requests that do not lead to an account are deleted or anonymized within 24 months. When information is no longer needed, we delete it or anonymize it.',
        ]],
        ['5. How we protect it', [
          'We use reasonable safeguards suited to the sensitivity of the information: encrypted connections (HTTPS), encrypted passwords, access limited to the people who need it, and providers chosen for their security practices. No system is perfectly secure; if an incident creates a risk of serious injury, we will notify you and the Commission d’accès à l’information as the law requires.',
        ]],
        ['6. Your rights', [
          [
            ['Access', 'ask what information we hold about you and get a copy.'],
            ['Correction', 'have it corrected if it is inaccurate, incomplete or ambiguous.'],
            ['Withdraw consent', 'stop receiving marketing messages, or withdraw a consent you gave, subject to legal or contractual limits.'],
            ['Deletion', 'ask us to delete your account and information we no longer need to keep.'],
            ['Portability', 'receive information you gave us in a structured, commonly used technology format.'],
          ],
          'Write to MAIL. We will answer within 30 days. If you are not satisfied with our answer, you can contact the Commission d’accès à l’information du Québec.',
        ]],
        ['7. Cookies and similar technologies', [
          [
            ['Necessary', 'keep your session open, remember your language and theme, and protect our forms against spam. No consent is required.'],
            ['Optional', 'audience measurement or advertising tools. If we add them, they will stay off until you accept them, and you can change your choice at any time.'],
          ],
          'You can also block or delete cookies in your browser settings. Some features may then stop working.',
        ]],
        ['8. Changes to this policy', [
          'We may update this policy. The new version is posted on this page with its effective date. If a change is significant, we will tell you by email or in the app before it takes effect.',
        ]],
      ],
    },
    fr: {
      title: 'Politique de confidentialité',
      intro: 'PlexAi, un produit de Ciftron, recueille des renseignements personnels lorsque vous visitez plexai.ca, remplissez un de nos formulaires ou utilisez l’application PlexAi. Cette politique explique ce que nous recueillons, pourquoi, à qui nous le communiquons, combien de temps nous le conservons et les droits que vous accordent la Loi sur la protection des renseignements personnels dans le secteur privé du Québec (Loi 25) et la LPRPDE canadienne.',
      sections: [
        ['Responsable de la protection des renseignements personnels', [
          'Notre responsable de la protection des renseignements personnels veille au traitement de vos renseignements et répond à vos demandes.',
          ['Titre : responsable de la protection des renseignements personnels de PlexAi', ['Coordonnées', 'MAIL']],
        ]],
        ['1. Ce que nous recueillons', [
          'Ce que vous nous fournissez :',
          [
            ['Demandes de démo et de contact', 'nom, courriel, téléphone, marchés où vous investissez et tout message envoyé par nos formulaires.'],
            ['Votre compte', 'nom, courriel, mot de passe (conservé chiffré) et votre forfait.'],
            ['Vos analyses', 'les propriétés, recherches, critères enregistrés et hypothèses de financement (mise de fonds, taux, loyers, dépenses) que vous saisissez.'],
            ['Vos échanges', 'le contenu des courriels, textos ou appels échangés avec notre équipe.'],
          ],
          'Ce qui est recueilli automatiquement :',
          [
            ['Paiement', 'traité par notre fournisseur de paiement. Nous ne voyons ni ne conservons jamais votre numéro de carte complet.'],
            ['Données techniques', 'adresse IP, type d’appareil et de navigateur, pages visitées et dates d’accès, utilisées pour exploiter et sécuriser le service.'],
            ['Préférences', 'votre langue et votre thème clair ou sombre, conservés dans votre navigateur.'],
          ],
          'Nous ne recueillons pas de renseignements sur les enfants. Le service ne s’adresse pas aux personnes de moins de 18 ans.',
        ]],
        ['2. Pourquoi nous les utilisons', [
          [
            'Vous donner accès à PlexAi et en exploiter les fonctionnalités (recherche, score, analyse approfondie, alertes).',
            'Répondre à votre demande de démo ou d’accès et créer votre compte.',
            'Gérer votre abonnement et vos paiements.',
            'Vous écrire au sujet de votre compte, de vos alertes et des modifications de ces documents.',
            'Vous envoyer nos nouvelles et offres, seulement si vous y avez consenti. Vous pouvez vous désabonner en tout temps.',
            'Sécuriser le service, prévenir la fraude et corriger les problèmes.',
            'Remplir nos obligations légales et comptables.',
          ],
          'Nous utilisons vos renseignements uniquement à ces fins, ou à une fin compatible permise par la loi. Nous ne vendons pas vos renseignements personnels.',
        ]],
        ['3. À qui nous les communiquons', [
          'Nous communiquons des renseignements aux fournisseurs qui nous aident à exploiter PlexAi, uniquement aux fins ci-dessus et selon des ententes qui les obligent à les protéger :',
          [
            'hébergement du site et de l’application, base de données et authentification;',
            'notre CRM et nos outils de formulaires, qui reçoivent ce que vous saisissez dans nos formulaires;',
            'envoi de courriels et de textos;',
            'traitement des paiements;',
            'services de cartographie et d’imagerie (par exemple les vues satellite et de rue d’une propriété);',
            'services d’intelligence artificielle qui aident à produire les verdicts et les analyses.',
          ],
          'Certains de ces fournisseurs se trouvent à l’extérieur du Québec, notamment aux États-Unis. Vos renseignements peuvent donc être communiqués et conservés hors du Québec. Avant un tel transfert, nous évaluons si les renseignements bénéficieront d’une protection adéquate.',
          'Nous pouvons aussi communiquer des renseignements si la loi l’exige, ou à un acquéreur si PlexAi ou Ciftron est vendue, sous réserve de cette politique.',
        ]],
        ['4. Durée de conservation', [
          'Nous conservons vos renseignements seulement le temps nécessaire aux fins ci-dessus : pendant la durée de votre compte, puis le temps exigé par nos obligations légales (par exemple, les registres fiscaux). Les demandes de démo et de contact qui ne mènent pas à un compte sont détruites ou anonymisées dans un délai de 24 mois. Lorsqu’un renseignement n’est plus nécessaire, nous le détruisons ou l’anonymisons.',
        ]],
        ['5. Comment nous les protégeons', [
          'Nous prenons des mesures de sécurité raisonnables selon la sensibilité des renseignements : connexions chiffrées (HTTPS), mots de passe chiffrés, accès limité aux personnes qui en ont besoin et fournisseurs choisis pour leurs pratiques de sécurité. Aucun système n’est parfaitement sûr; si un incident présente un risque de préjudice sérieux, nous vous aviserons, ainsi que la Commission d’accès à l’information, comme la loi l’exige.',
        ]],
        ['6. Vos droits', [
          [
            ['Accès', 'savoir quels renseignements nous détenons sur vous et en obtenir une copie.'],
            ['Rectification', 'les faire corriger s’ils sont inexacts, incomplets ou équivoques.'],
            ['Retrait du consentement', 'cesser de recevoir nos communications marketing ou retirer un consentement donné, sous réserve des limites légales ou contractuelles.'],
            ['Suppression', 'nous demander de supprimer votre compte et les renseignements que nous n’avons plus à conserver.'],
            ['Portabilité', 'recevoir les renseignements que vous nous avez fournis dans un format technologique structuré et couramment utilisé.'],
          ],
          'Écrivez à MAIL. Nous répondrons dans un délai de 30 jours. Si vous n’êtes pas satisfait de notre réponse, vous pouvez vous adresser à la Commission d’accès à l’information du Québec.',
        ]],
        ['7. Témoins et technologies similaires', [
          [
            ['Nécessaires', 'maintenir votre session, retenir votre langue et votre thème, et protéger nos formulaires contre le pourriel. Aucun consentement requis.'],
            ['Optionnels', 'outils de mesure d’audience ou de publicité. Si nous en ajoutons, ils resteront désactivés jusqu’à ce que vous les acceptiez, et vous pourrez changer votre choix en tout temps.'],
          ],
          'Vous pouvez aussi bloquer ou supprimer les témoins dans les paramètres de votre navigateur. Certaines fonctionnalités pourraient alors ne plus fonctionner.',
        ]],
        ['8. Modifications de cette politique', [
          'Nous pouvons mettre à jour cette politique. La nouvelle version est publiée sur cette page avec sa date d’entrée en vigueur. Si un changement est important, nous vous en informerons par courriel ou dans l’application avant qu’il prenne effet.',
        ]],
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of use',
      intro: 'These terms govern your use of plexai.ca and the PlexAi application, operated by Ciftron. By creating an account or using PlexAi, you accept them. If you do not accept them, do not use the service.',
      sections: [
        ['1. Who PlexAi is for', [
          'PlexAi is an analysis tool for real estate investors, brokers and portfolio managers who buy or study plexes and small multifamily buildings in Quebec. You must be at least 18 years old and able to enter into a contract to use it.',
        ]],
        ['2. What the service does', [
          'PlexAi gathers listing data and public sources (such as assessment rolls, zoning bylaws and comparable sales), scores properties and models their finances using the assumptions you enter.',
          [
            'Scores, verdicts, valuations, cash-flow figures and projections are estimates. They can be incomplete or wrong, and listing data can change without notice.',
            'Zoning and development-potential estimates are a guide only and must always be confirmed with the municipality.',
            'PlexAi does not provide financial, legal, tax, appraisal or brokerage advice. It does not replace a licensed professional, an inspection or your own due diligence.',
          ],
          'You remain solely responsible for your investment decisions.',
        ]],
        ['3. Your account', [
          [
            'Give accurate information and keep it up to date.',
            'Keep your password confidential. You are responsible for activity on your account.',
            'An account is for one person. Do not share it or resell access.',
            'Tell us right away at MAIL if you think your account has been compromised.',
          ],
        ]],
        ['4. Plans, payment and renewal', [
          'Access is sold by plan (for example, 6 months or 1 year). The price, taxes, duration and renewal terms are those shown when you buy. Fees are payable in advance.',
          'If your plan renews automatically, this is stated at checkout and you can cancel before the renewal date to avoid the next charge. Cancelling stops the renewal; you keep access until the end of the period already paid.',
          'Except where the law requires otherwise or a refund offer is shown at the time of purchase, amounts paid are not refundable. We may change our prices for future periods with reasonable notice.',
        ]],
        ['5. Acceptable use', [
          'You agree not to:',
          [
            'copy, scrape, resell or redistribute PlexAi data, scores or reports, except for your own investment work and sharing with your advisors;',
            'use bots or automated tools to extract data, or overload, probe or disrupt the service;',
            'reverse-engineer the service or try to access accounts or systems that are not yours;',
            'use PlexAi to break the law, infringe others’ rights or mislead anyone.',
          ],
        ]],
        ['6. Intellectual property', [
          'PlexAi, its software, design, scoring methods, texts and logos belong to Ciftron or its licensors. We grant you a personal, non-exclusive, non-transferable right to use the service during your plan. The data and assumptions you enter stay yours; you allow us to use them to provide the service to you.',
        ]],
        ['7. Availability and changes', [
          'We work to keep PlexAi available and accurate, but we do not guarantee it will be uninterrupted or error-free. We may improve, change or remove features. If a change significantly reduces what you paid for, we will tell you in advance.',
        ]],
        ['8. Suspension and termination', [
          'You can stop using PlexAi at any time. We may suspend or close an account that breaks these terms, after notice when reasonable. When an account closes, your right to use the service ends and we handle your information as described in our privacy policy.',
        ]],
        ['9. Liability', [
          'To the extent the law allows, PlexAi is provided “as is” and Ciftron is not liable for indirect losses or for investment decisions, lost profits or lost opportunities based on the service. Our total liability is limited to the amount you paid for PlexAi in the 12 months before the event.',
          'Nothing in these terms limits rights you have that cannot be excluded by law, including under Quebec’s Consumer Protection Act if it applies to you.',
        ]],
        ['10. Changes to these terms', [
          'We may update these terms. The new version is posted on this page with its effective date, and we will notify you of significant changes before they take effect. Continuing to use PlexAi after that date means you accept the new terms.',
        ]],
        ['11. Governing law and language', [
          'These terms are governed by the laws of Quebec and the federal laws of Canada that apply there. Any dispute will be heard by the courts of the province of Quebec.',
          'These terms are available in French and English. In case of difference between the two, the French version prevails.',
        ]],
        ['12. Contact', [
          'Questions about these terms: MAIL.',
        ]],
      ],
    },
    fr: {
      title: 'Conditions d’utilisation',
      intro: 'Les présentes conditions encadrent votre utilisation de plexai.ca et de l’application PlexAi, exploitées par Ciftron. En créant un compte ou en utilisant PlexAi, vous les acceptez. Si vous ne les acceptez pas, n’utilisez pas le service.',
      sections: [
        ['1. À qui s’adresse PlexAi', [
          'PlexAi est un outil d’analyse pour les investisseurs immobiliers, les courtiers et les gestionnaires de portefeuille qui achètent ou étudient des plex et de petits immeubles multilogements au Québec. Vous devez avoir au moins 18 ans et être apte à contracter pour l’utiliser.',
        ]],
        ['2. Ce que fait le service', [
          'PlexAi rassemble des données d’inscriptions et des sources publiques (comme les rôles d’évaluation, les règlements de zonage et les ventes comparables), attribue un score aux propriétés et modélise leurs finances selon les hypothèses que vous saisissez.',
          [
            'Les scores, verdicts, évaluations, flux de trésorerie et projections sont des estimations. Ils peuvent être incomplets ou erronés, et les données d’inscription peuvent changer sans préavis.',
            'Les estimations de zonage et de potentiel de développement sont un guide seulement et doivent toujours être confirmées auprès de la municipalité.',
            'PlexAi ne fournit pas de conseils financiers, juridiques, fiscaux, d’évaluation ou de courtage. Il ne remplace pas un professionnel agréé, une inspection ni votre propre vérification diligente.',
          ],
          'Vous demeurez seul responsable de vos décisions d’investissement.',
        ]],
        ['3. Votre compte', [
          [
            'Fournissez des renseignements exacts et tenez-les à jour.',
            'Gardez votre mot de passe confidentiel. Vous êtes responsable des activités sur votre compte.',
            'Un compte est pour une seule personne. Ne le partagez pas et ne revendez pas l’accès.',
            'Avisez-nous sans délai à MAIL si vous croyez que votre compte a été compromis.',
          ],
        ]],
        ['4. Forfaits, paiement et renouvellement', [
          'L’accès est vendu par forfait (par exemple, 6 mois ou 1 an). Le prix, les taxes, la durée et les modalités de renouvellement sont ceux affichés au moment de l’achat. Les frais sont payables d’avance.',
          'Si votre forfait se renouvelle automatiquement, c’est indiqué au paiement et vous pouvez annuler avant la date de renouvellement pour éviter le prochain prélèvement. L’annulation met fin au renouvellement; vous conservez l’accès jusqu’à la fin de la période déjà payée.',
          'Sauf si la loi l’exige ou qu’une offre de remboursement est affichée au moment de l’achat, les sommes payées ne sont pas remboursables. Nous pouvons modifier nos prix pour les périodes futures avec un préavis raisonnable.',
        ]],
        ['5. Utilisation acceptable', [
          'Vous vous engagez à ne pas :',
          [
            'copier, extraire, revendre ou redistribuer les données, scores ou rapports de PlexAi, sauf pour votre propre travail d’investissement et pour les partager avec vos conseillers;',
            'utiliser des robots ou outils automatisés pour extraire des données, ni surcharger, sonder ou perturber le service;',
            'faire de l’ingénierie inverse du service ou tenter d’accéder à des comptes ou systèmes qui ne sont pas les vôtres;',
            'utiliser PlexAi pour enfreindre la loi, porter atteinte aux droits d’autrui ou induire quiconque en erreur.',
          ],
        ]],
        ['6. Propriété intellectuelle', [
          'PlexAi, son logiciel, son design, ses méthodes de notation, ses textes et ses logos appartiennent à Ciftron ou à ses concédants. Nous vous accordons un droit personnel, non exclusif et non transférable d’utiliser le service pendant votre forfait. Les données et hypothèses que vous saisissez vous appartiennent; vous nous permettez de les utiliser pour vous fournir le service.',
        ]],
        ['7. Disponibilité et modifications', [
          'Nous travaillons à garder PlexAi disponible et exact, mais nous ne garantissons pas qu’il sera ininterrompu ou exempt d’erreurs. Nous pouvons améliorer, modifier ou retirer des fonctionnalités. Si un changement réduit de façon importante ce que vous avez payé, nous vous en aviserons à l’avance.',
        ]],
        ['8. Suspension et résiliation', [
          'Vous pouvez cesser d’utiliser PlexAi en tout temps. Nous pouvons suspendre ou fermer un compte qui enfreint ces conditions, après avis lorsque c’est raisonnable. À la fermeture d’un compte, votre droit d’utiliser le service prend fin et nous traitons vos renseignements comme le décrit notre politique de confidentialité.',
        ]],
        ['9. Responsabilité', [
          'Dans la mesure permise par la loi, PlexAi est fourni « tel quel » et Ciftron n’est pas responsable des pertes indirectes ni des décisions d’investissement, profits perdus ou occasions manquées fondés sur le service. Notre responsabilité totale est limitée au montant que vous avez payé pour PlexAi dans les 12 mois précédant l’événement.',
          'Rien dans ces conditions ne limite les droits que la loi vous accorde et qui ne peuvent être exclus, notamment en vertu de la Loi sur la protection du consommateur du Québec si elle s’applique à vous.',
        ]],
        ['10. Modifications des conditions', [
          'Nous pouvons mettre à jour ces conditions. La nouvelle version est publiée sur cette page avec sa date d’entrée en vigueur, et nous vous aviserons des changements importants avant qu’ils prennent effet. Continuer d’utiliser PlexAi après cette date signifie que vous acceptez les nouvelles conditions.',
        ]],
        ['11. Droit applicable et langue', [
          'Ces conditions sont régies par les lois du Québec et les lois fédérales du Canada qui s’y appliquent. Tout litige sera entendu par les tribunaux de la province de Québec.',
          'Ces conditions sont offertes en français et en anglais. En cas de divergence, la version française prévaut.',
        ]],
        ['12. Nous joindre', [
          'Questions sur ces conditions : MAIL.',
        ]],
      ],
    },
  },
};

/* Replace the MAIL token in text with the clickable address. */
function withMail(text) {
  if (typeof text !== 'string' || !text.includes('MAIL')) return text;
  const parts = text.split('MAIL');
  return parts.flatMap((p, i) => (i ? [<Mail key={i} />, p] : [p]));
}

function Item({ item, colon }) {
  if (Array.isArray(item)) return <li><strong>{item[0]}{colon}</strong> {withMail(item[1])}</li>;
  return <li>{withMail(item)}</li>;
}

export default function LegalPage({ kind, lang }) {
  const d = DOCS[kind][lang];
  const other = kind === 'privacy' ? 'terms' : 'privacy';
  const otherTitle = DOCS[other][lang].title;
  const colon = lang === 'fr' ? ' :' : ':';
  return (
    <article className="lp wrap">
      <a className="lp-back" href="/">← {lang === 'fr' ? 'Retour à l’accueil' : 'Back to home'}</a>
      <h1>{d.title}</h1>
      <p className="lp-date">{lang === 'fr' ? 'En vigueur le ' : 'Effective '}{EFFECTIVE[lang]}</p>
      <p className="lp-intro">{d.intro}</p>
      <nav className="lp-toc" aria-label={lang === 'fr' ? 'Sommaire' : 'Contents'}>
        {d.sections.map(([h], i) => <a key={h} href={`#s${i}`}>{h}</a>)}
      </nav>
      {d.sections.map(([h, blocks], i) => (
        <section key={h} id={`s${i}`}>
          <h2>{h}</h2>
          {blocks.map((b, k) => {
            if (typeof b === 'string') return <p key={k}>{withMail(b)}</p>;
            /* contact box: [title, [label, MAIL]] */
            if (b.length === 2 && typeof b[0] === 'string' && Array.isArray(b[1]) && b[1][1] === 'MAIL') {
              return <div className="lp-box" key={k}><p>{b[0]}</p><p>{b[1][0]}{colon} <Mail /></p></div>;
            }
            return <ul key={k}>{b.map((it, j) => <Item key={j} item={it} colon={colon} />)}</ul>;
          })}
        </section>
      ))}
      <p className="lp-also">
        {lang === 'fr' ? 'Voir aussi : ' : 'See also: '}
        <a href={LEGAL_PATHS[other][lang]}>{otherTitle}</a>
      </p>
    </article>
  );
}

export const legalTitle = (kind, lang) => DOCS[kind][lang].title;
