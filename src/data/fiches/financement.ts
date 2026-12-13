import type { Fiche } from '../types';

const DOSSIER = 'Dossier « Financement de l’économie »';
const NOTES = 'Notes de cours (Finance.pdf)';
const COURS = 'Cours — Histoire de la pensée économique (notes)';
const FICHE = 'Fiche de révision (Word)';

export const fichesFinancement: Fiche[] = [
  {
    id: 'circuit-economique',
    chapter: 'financement',
    title: 'Les agents économiques et le circuit économique',
    summary: 'Ménages, sociétés non financières, sociétés financières et administrations publiques échangent des flux réels et monétaires.',
    definition: `Un **agent économique** est un acteur qui participe à l’économie. On regroupe les agents en grandes catégories (secteurs institutionnels) : **ménages**, **sociétés non financières**, **sociétés financières** et **administrations publiques**. Le **circuit économique** représente les **flux** (travail, biens, revenus, impôts, épargne, crédits) qui circulent entre eux.`,
    explication: `- **Ménages** : les personnes qui partagent un même logement. Ils consomment, offrent leur force de travail et épargnent.
- **Sociétés non financières** (les entreprises) : elles produisent des biens et des services marchands et investissent.
- **Sociétés financières** (banques, assurances, fonds d’investissement) : elles collectent l’épargne et financent l’économie (prêts, crédits).
- **Administrations publiques** (État, collectivités, sécurité sociale) : elles prélèvent des impôts et des cotisations, versent des aides sociales et financent des infrastructures (santé, éducation, transports).

Selon qu’ils dépensent plus ou moins qu’ils ne gagnent, ces agents sont **à capacité** ou **à besoin de financement** (voir [[capacite-besoin]]).

::note complement
La comptabilité nationale ajoute un cinquième ensemble, le **reste du monde** (les agents étrangers), qui finance l’économie française quand celle-ci est globalement en besoin de financement.`,
    mecanisme: `::figure circuit

- Ménages → entreprises : **force de travail** (travail, compétences).
- Entreprises → ménages : **revenus** (salaires, dividendes, intérêts).
- Ménages → administrations : **prélèvements obligatoires** (impôts, taxes comme la TVA, cotisations sociales).
- Administrations → ménages : **aides sociales** et infrastructures (santé, éducation, transports).
- Entreprises → administrations : **impôts** (impôt sur les sociétés, TVA) ; administrations → entreprises : **aides** (subventions, allègements).
- Entreprises → sociétés financières : **épargne** (dépôts, placements) ; sociétés financières → entreprises : **financements** (prêts, crédits).`,
    exemple: `Léa travaille dans une entreprise de transport (elle apporte son travail) et reçoit un salaire (revenu). Sur ce salaire, elle paie des cotisations et l’impôt sur le revenu (administrations publiques), et elle perçoit une aide au logement. Elle dépose 200 € par mois sur un livret : sa banque (société financière) prête cet argent à une PME qui achète un camion. Le même euro a circulé entre les quatre agents.`,
    retenir: [
      'Quatre agents : ménages, sociétés non financières, sociétés financières, administrations publiques.',
      'Le circuit relie les agents par des flux réels (travail, biens) et monétaires (revenus, impôts, épargne, crédits).',
      'Les sociétés financières font le lien entre ceux qui épargnent et ceux qui investissent.',
      'Quesnay (physiocrates) représentait déjà l’économie comme un circuit dans son Tableau économique.',
    ],
    piege: `Les **administrations publiques** ne se limitent pas à l’État : elles comprennent aussi les collectivités territoriales et la sécurité sociale. Et une banque n’est pas une société non financière : c’est une **société financière**.`,
    question: {
      q: 'Présentez les agents économiques et les principaux flux qui les relient dans le circuit économique.',
      elements: [
        'Quatre agents : ménages, sociétés non financières, sociétés financières, administrations publiques (et le reste du monde).',
        'Rôle de chacun : consommer et travailler, produire, financer, prélever et redistribuer.',
        'Flux réels : travail des ménages vers les entreprises ; biens et services.',
        'Flux monétaires : revenus, prélèvements obligatoires, aides, épargne, crédits.',
        'Distinction entre agents à capacité et à besoin de financement.',
      ],
      keywords: ['ménages', 'sociétés non financières|entreprises', 'sociétés financières|banques', 'administrations publiques|État', 'circuit', 'flux', 'revenus|salaires', 'prélèvements obligatoires|impôts', 'épargne', 'crédit|crédits|prêts'],
    },
    sources: [COURS, NOTES, DOSSIER],
  },
  {
    id: 'capacite-besoin',
    chapter: 'financement',
    title: 'Capacité et besoin de financement',
    summary: 'Épargne supérieure à l’investissement : capacité ; épargne inférieure : besoin. Le financement de l’économie relie les deux.',
    definition: `Un agent a une **capacité de financement** quand ses revenus sont supérieurs à ses dépenses : son **épargne dépasse son investissement**. Il a un **besoin de financement** dans la situation inverse : **épargne inférieure à l’investissement**.

::formula
Capacité (+) ou besoin (−) de financement = épargne − investissement`,
    explication: `D’après le dossier (Biasutti et Braquet), les agents à capacité financent leurs propres investissements **et** dégagent en plus une **épargne financière** qu’ils peuvent placer. Les agents à besoin sont dans la situation symétrique.

**Globalement**, en France : les **ménages** sont en capacité de financement, les **entreprises** et les **administrations publiques** sont en besoin. C’est une simplification : il existe des entreprises en capacité et des ménages en besoin (ceux qui achètent un logement à crédit, par exemple).

Le **financement de l’économie** désigne l’ensemble des mécanismes qui permettent de **transférer les ressources des agents à capacité vers les agents à besoin**, soit directement (marchés financiers), soit par l’intermédiaire des banques (voir [[financement-externe]]).

**Un agent à besoin épargne-t-il ?** Oui, souvent : une entreprise qui conserve une partie de ses bénéfices épargne. Mais cette épargne ne suffit pas à couvrir son investissement.`,
    mecanisme: `Lecture du graphique de la Banque de France (doc. b, en milliards d’euros, lecture approximative) :

::table
Agent | Situation habituelle | Ordre de grandeur
Ménages | Capacité de financement, chaque année | + 35 à + 80 ; environ + 170 en 2020 et + 115 en 2021
Administrations publiques | Besoin de financement, chaque année | jusqu’à − 140 en 2009-2010 ; environ − 215 en 2020
Sociétés non financières | Plutôt en besoin depuis le milieu des années 2000 | quelques dizaines de milliards
Sociétés financières | Plutôt en capacité | quelques dizaines de milliards
Total de l’économie | Besoin depuis 2006-2007 environ | environ − 60 en 2020

Quand l’économie nationale est globalement en besoin, c’est le **reste du monde** (l’épargne étrangère) qui la finance.

::note divergence
Le dossier demande la capacité de financement des ménages « en 2022 », mais le graphique s’arrête en 2021 : la question vise sans doute 2021 (environ 115 milliards d’euros).`,
    exemple: `Étude de cas du dossier : le 1er janvier 2023, un entrepreneur a un **besoin de financement** de 10 000 € (épargne < investissement) pour lancer une campagne de marketing. Une amie qui a une **capacité de financement** (épargne > investissement) lui prête cette somme à 6 % : le financement de l’économie, c’est exactement ce transfert.

**Effet du Covid (2020)** : les ménages, privés de nombreuses occasions de consommer pendant les confinements, voient leur capacité de financement bondir (environ 170 milliards d’euros), tandis que le besoin des administrations publiques se creuse fortement (environ 215 milliards) pour soutenir l’économie.`,
    retenir: [
      'Capacité : épargne > investissement ; besoin : épargne < investissement.',
      'En général : ménages en capacité, entreprises et administrations publiques en besoin.',
      'Un agent à besoin peut épargner, mais pas assez pour couvrir ses investissements.',
      'Financement de l’économie = transfert des ressources des agents à capacité vers les agents à besoin.',
      'La France est globalement en besoin depuis le milieu des années 2000 : le reste du monde la finance.',
    ],
    piege: `« Besoin de financement » ne veut pas dire « pauvre » ni « qui n’épargne pas ». Une grande entreprise très rentable peut être en besoin de financement si elle investit massivement. Et ne confonds pas **épargne** (part du revenu non consommée) et **capacité de financement** (ce qui reste une fois l’investissement financé).`,
    question: {
      q: 'Distinguez agent à capacité et agent à besoin de financement. Qu’est-ce que le financement de l’économie ?',
      elements: [
        'Capacité : revenus > dépenses, épargne > investissement → épargne financière à placer.',
        'Besoin : épargne < investissement → l’agent doit trouver des fonds extérieurs.',
        'En France : ménages en capacité ; entreprises et administrations publiques en besoin (simplification).',
        'Un agent à besoin peut épargner, mais insuffisamment.',
        'Financement de l’économie : transfert des fonds des agents à capacité vers les agents à besoin, directement ou par les banques.',
      ],
      keywords: ['capacité de financement', 'besoin de financement', 'épargne', 'investissement', 'ménages', 'entreprises', 'administrations publiques|État', 'transfert|mettre en relation|mise en relation'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'revenu-disponible',
    chapter: 'financement',
    title: 'Revenu disponible, consommation et épargne des ménages',
    summary: 'Revenus primaires + transferts − prélèvements = revenu disponible, partagé entre consommation et épargne.',
    definition: `Le **revenu disponible** est la somme dont un ménage dispose réellement pour **consommer et épargner**, une fois la redistribution effectuée.

::formula
Revenu disponible = revenus primaires + revenus de transfert − prélèvements obligatoires
Épargne = revenu disponible − consommation
Taux d’épargne = (épargne ÷ revenu disponible) × 100`,
    explication: `- **Revenus primaires** : revenus perçus grâce à la participation, directe ou indirecte, à la production, **avant toute redistribution**. Ils comprennent les **revenus du travail** (salaires), les revenus non salariés (bénéfices, honoraires) et les **revenus de la propriété** (loyers, dividendes, intérêts).
- **Revenus de transfert** (prestations sociales) : allocations familiales, aides au logement, minima sociaux, pensions de retraite…
- **Prélèvements obligatoires** : **cotisations sociales** (maladie, invalidité, retraites, chômage) et **impôts directs** (impôt sur le revenu, taxe foncière, impôt sur la fortune immobilière).

Le revenu disponible se partage entre **consommation** et **épargne**. L’épargne peut financer un **investissement** (achat immobilier) ; ce qui reste constitue la **capacité de financement** du ménage.`,
    mecanisme: `::flow
Revenus primaires (salaires, revenus de la propriété…)
+ revenus de transfert (prestations sociales)
− prélèvements obligatoires (cotisations, impôts directs)
= revenu disponible, partagé entre consommation et épargne
Épargne − investissement (achat immobilier) = capacité ou besoin de financement`,
    exemple: `**Cas de Nadège** (dossier) : salaire brut 2 000 €, pension alimentaire 500 €, allocations familiales 140 €, aide au logement 110 € par mois ; cotisations salariales 300 € et impôt sur le revenu 200 € par mois.

::formula
Revenu disponible mensuel = 2 000 + 500 + 140 + 110 − 300 − 200 = 2 250 €
Revenu disponible annuel = 2 250 × 12 = 27 000 €
Consommation = 27 000 × 0,60 = 16 200 € ; épargne = 27 000 − 16 200 = 10 800 € (taux d’épargne 40 %)
Capacité de financement = 10 800 − 6 000 (studio) = 4 800 €

Si Nadège achète une voiture de 7 000 €, elle passe à un **besoin de financement** de 2 200 € (7 000 − 4 800) : elle doit emprunter.

::note divergence
Tes notes contiennent des calculs erronés pour ce cas (« 20 000 + 500 + … = 20 250 », « 243 000 par an » et une épargne de « 10 200 »). Le bon résultat est 2 250 € par mois, 27 000 € par an et une épargne de 10 800 €.`,
    retenir: [
      'Revenu disponible = revenus primaires + transferts − prélèvements obligatoires.',
      'Épargne = revenu disponible − consommation ; taux d’épargne = épargne ÷ revenu disponible × 100.',
      'Prélèvements obligatoires = cotisations sociales + impôts.',
      'Épargne − investissement = capacité (si positif) ou besoin (si négatif) de financement.',
      'Cas Nadège : 27 000 € de revenu disponible, 10 800 € d’épargne, 4 800 € de capacité.',
    ],
    piege: `Ne pas oublier de **multiplier par 12** quand on demande un montant annuel. Ne pas confondre **revenus primaires** (avant redistribution) et **revenu disponible** (après). Dans le cas de Nadège, la pension alimentaire est un transfert entre ménages : elle s’ajoute bien aux revenus.`,
    question: {
      q: 'Comment calcule-t-on le revenu disponible et l’épargne d’un ménage ? Comment en déduit-on sa capacité ou son besoin de financement ?',
      elements: [
        'Revenus primaires (travail, propriété) + revenus de transfert (prestations sociales) − prélèvements obligatoires (cotisations, impôts).',
        'Revenu disponible = ce qui reste pour consommer et épargner.',
        'Épargne = revenu disponible − consommation ; taux d’épargne = épargne ÷ RD × 100.',
        'Épargne − investissement : positif → capacité, négatif → besoin de financement.',
        'Illustration chiffrée (ex. Nadège : 27 000 € de RD, 10 800 € d’épargne, 4 800 € de capacité).',
      ],
      keywords: ['revenu disponible', 'revenus primaires', 'transfert|prestations sociales', 'prélèvements obligatoires', 'cotisations', 'impôt|impôts', 'consommation', 'épargne', 'taux d’épargne|taux d epargne', 'capacité de financement|besoin de financement'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'autofinancement',
    chapter: 'financement',
    title: 'Le financement interne : l’autofinancement',
    summary: 'L’entreprise finance ses investissements avec ses propres ressources : bénéfices conservés et amortissements.',
    definition: `Le **financement interne** consiste, pour une entreprise, à financer ses investissements avec **ses propres ressources**. On parle d’**autofinancement** :

::formula
Autofinancement = amortissements + bénéfices conservés`,
    explication: `Pour trouver l’autofinancement, on suit la **répartition des revenus issus de la production** :
- **Chiffre d’affaires (CA)** = quantités vendues × prix.
- **Valeur ajoutée (VA)** = CA − consommations intermédiaires (CI). C’est la richesse réellement créée par l’entreprise.
- **Excédent brut d’exploitation (EBE)** = VA − rémunération des salariés − impôts sur la production.
- **Bénéfice conservé** = EBE − intérêts − dividendes − impôt sur les sociétés − amortissements.

Les **amortissements** sont des sommes mises de côté pour **renouveler les machines** usées : ils restent dans l’entreprise et font donc partie de l’autofinancement.

Le **PIB** d’un pays est la **somme des valeurs ajoutées** (production marchande), à laquelle on ajoute le coût de production des productions non marchandes.

**Avantage** : l’entreprise reste indépendante et ne paie pas d’intérêts. **Limite** : l’autofinancement suffit rarement pour les gros investissements, d’où le recours au **financement externe** (voir [[financement-externe]]).`,
    mecanisme: `::flow
Chiffre d’affaires − consommations intermédiaires = valeur ajoutée
Valeur ajoutée − salaires et cotisations − impôts sur la production = EBE
EBE − intérêts − dividendes − impôt sur les sociétés − amortissements = bénéfice conservé
Amortissements + bénéfice conservé = autofinancement`,
    exemple: `**Entreprise Najma** (dossier, 2022) : 20 000 jeans vendus 50 € ; consommations intermédiaires 400 000 € ; masse salariale 350 000 € ; impôts sur la production 50 000 € ; intérêts 30 000 € ; dividendes 25 000 € ; impôt sur les sociétés 20 000 € ; amortissements 40 000 €.

::formula
CA = 20 000 × 50 = 1 000 000 €
VA = 1 000 000 − 400 000 = 600 000 €
EBE = 600 000 − 350 000 − 50 000 = 200 000 €
Bénéfice conservé = 200 000 − 30 000 − 25 000 − 20 000 − 40 000 = 85 000 €
Autofinancement = 40 000 + 85 000 = 125 000 €

Najma veut acheter une machine de 300 000 € : son autofinancement ne suffit pas. Il lui manque **175 000 €**, qu’elle doit trouver par un **emprunt bancaire** (financement indirect) ou par l’**émission d’actions ou d’obligations** (financement direct).

::note complement
Le **taux d’autofinancement** (autofinancement ÷ investissement × 100) vaut ici 125 000 ÷ 300 000 ≈ 41,7 %.`,
    retenir: [
      'Financement interne = autofinancement = amortissements + bénéfices conservés.',
      'VA = CA − CI ; EBE = VA − salaires − impôts sur la production.',
      'Bénéfice conservé = EBE − intérêts − dividendes − IS − amortissements.',
      'Avantage : indépendance, pas d’intérêts. Limite : souvent insuffisant.',
      'Cas Najma : 125 000 € d’autofinancement pour 300 000 € d’investissement → 175 000 € à financer de l’extérieur.',
    ],
    piege: `Ne pas oublier d’**ajouter les amortissements** au bénéfice conservé : ils ne sortent pas de l’entreprise. Et ne confonds pas **chiffre d’affaires** (tout ce qui est vendu) et **valeur ajoutée** (ce que l’entreprise a réellement créé, une fois retirées les consommations intermédiaires).`,
    question: {
      q: 'Qu’est-ce que l’autofinancement ? Montrez, à l’aide d’un exemple chiffré, comment on le calcule et quelles sont ses limites.',
      elements: [
        'Financement interne : l’entreprise utilise ses propres ressources.',
        'Autofinancement = amortissements + bénéfices conservés.',
        'Étapes : CA → VA (− CI) → EBE (− salaires, − impôts sur la production) → bénéfice conservé.',
        'Exemple Najma : 125 000 € d’autofinancement.',
        'Limite : insuffisant pour un investissement de 300 000 € → recours au financement externe (emprunt, actions, obligations).',
      ],
      keywords: ['autofinancement', 'financement interne', 'amortissements', 'bénéfices conservés|bénéfice conservé', 'valeur ajoutée', 'EBE|excédent brut', 'chiffre d’affaires|chiffre d affaires', 'financement externe', 'emprunt'],
    },
    sources: [DOSSIER, COURS, NOTES, FICHE],
  },
  {
    id: 'financement-externe',
    chapter: 'financement',
    title: 'Financement externe : direct ou indirect',
    summary: 'Indirect : la banque sert d’intermédiaire. Direct : l’entreprise émet des titres sur les marchés financiers.',
    definition: `Le **financement externe** consiste à obtenir des fonds **venant d’autres agents économiques**. Il peut être :
- **indirect** : une **banque** sert d’**intermédiaire** entre l’épargnant et l’emprunteur (crédit bancaire) — on parle d’**intermédiation bancaire** ;
- **direct** : l’entreprise obtient l’argent **directement auprès des investisseurs**, sur les **marchés financiers**, en émettant des **actions** ou des **obligations**.`,
    explication: `Une entreprise a besoin de financement externe quand son **autofinancement ne suffit pas** à couvrir ses investissements.

- **Financement indirect** : la banque collecte l’épargne (dépôts) et accorde des crédits. C’est elle qui choisit les emprunteurs et supporte le risque de non-remboursement.
- **Financement direct** : l’entreprise émet des titres achetés par des ménages ou des investisseurs (fonds, assurances). Il n’y a pas d’intermédiaire qui prête son propre argent.

**Toutes les entreprises n’ont pas le même accès aux marchés.** Les grandes entreprises, connues des investisseurs, se financent surtout sur les marchés ; les PME dépendent du crédit bancaire.

::table
Taille de l’entreprise (France, 2017) | Crédit bancaire | Marchés financiers | Autres
PME | 83 % | 7 % | 10 %
Entreprises de taille intermédiaire | 67 % | 30 % | 3 %
Grandes entreprises | 26 % | 73 % | 1 %
Ensemble | 48 % | 49 % | 3 %

Source du tableau : Banque de France, base FIBEN, novembre 2018 (en % des dettes des entreprises).`,
    mecanisme: `::figure financement`,
    exemple: `Pour financer sa machine de 300 000 €, l’entreprise Najma (une PME) demandera très probablement un **prêt à sa banque** : c’est du financement indirect. Une grande entreprise du CAC 40 qui veut construire une usine pourra plutôt **émettre des obligations** souscrites par des investisseurs : c’est du financement direct.

**Lecture de la donnée entourée du graphique** : en 2017, en France, le financement par les marchés financiers représente **7 % des dettes des PME**.`,
    retenir: [
      'Financement externe : les fonds viennent d’autres agents, parce que l’autofinancement ne suffit pas.',
      'Indirect = crédit bancaire, la banque est intermédiaire (intermédiation bancaire).',
      'Direct = émission d’actions ou d’obligations sur les marchés financiers.',
      'PME : 83 % de crédit bancaire, 7 % de marchés ; grandes entreprises : 73 % de marchés.',
    ],
    piege: `« Direct » ne veut pas dire « sans marché » : c’est l’inverse. Le financement **direct** passe par les **marchés financiers** (pas d’intermédiaire qui prête), le financement **indirect** passe par une **banque**. Retiens : indirect = intermédiaire.`,
    question: {
      q: 'Distinguez le financement interne et le financement externe, puis le financement direct et indirect des entreprises.',
      elements: [
        'Interne : autofinancement (amortissements + bénéfices conservés).',
        'Externe : fonds apportés par d’autres agents quand l’autofinancement est insuffisant.',
        'Indirect : crédit bancaire, la banque intermédiaire supporte le risque.',
        'Direct : émission d’actions (titres de propriété) ou d’obligations (titres de créance) sur les marchés financiers.',
        'Accès inégal : PME dépendantes des banques (83 % de crédit), grandes entreprises sur les marchés (73 %).',
      ],
      keywords: ['financement interne|autofinancement', 'financement externe', 'direct', 'indirect', 'banque|bancaire', 'intermédiaire|intermédiation', 'marchés financiers', 'actions', 'obligations', 'PME'],
    },
    sources: [DOSSIER, FICHE],
  },
  {
    id: 'actions-obligations',
    chapter: 'financement',
    title: 'Actions et obligations',
    summary: 'L’action fait de l’investisseur un propriétaire payé en dividendes ; l’obligation en fait un créancier payé en intérêts.',
    definition: `Une **action** est un **titre de propriété** : l’investisseur devient **propriétaire d’une partie de l’entreprise** (actionnaire). Une **obligation** est un **titre de créance** : l’investisseur **prête de l’argent** à l’entreprise ou à l’État (il devient créancier).`,
    explication: `::table
 | Action | Obligation
Nature juridique | Titre de propriété (part du capital) | Titre de créance (prêt)
L’investisseur devient | Actionnaire, copropriétaire | Obligataire, créancier
Rémunération | Dividende : part des bénéfices, variable | Intérêt fixé à l’avance
Remboursement | Pas de remboursement : on revend l’action | Remboursement à l’échéance prévue
Risque | Élevé : dépend des résultats de l’entreprise | Plus faible : risque de défaut de l’émetteur
Émetteurs | Sociétés | Sociétés et État

- **Dividende** : part des bénéfices versée aux actionnaires. Il n’est pas garanti : pas de bénéfice, pas de dividende.
- **Intérêt** : rémunération versée en échange d’un prêt, selon les conditions prévues au contrat.

L’**État** émet des obligations pour financer son déficit (voir [[budget-etat]]), mais jamais d’actions.

::note complement
L’actionnaire dispose généralement d’un droit de vote en assemblée générale et peut réaliser une plus-value s’il revend l’action plus cher. En cas de faillite, les créanciers (dont les obligataires) sont remboursés avant les actionnaires.`,
    mecanisme: `::flow
L’entreprise a besoin de capitaux
Option 1 : elle émet des actions → les acheteurs deviennent propriétaires et reçoivent des dividendes si l’entreprise fait des bénéfices
Option 2 : elle émet des obligations → les acheteurs deviennent créanciers, reçoivent des intérêts et sont remboursés à l’échéance`,
    exemple: `Tu achètes une **action** d’une entreprise de vêtements à 50 €. Si l’entreprise fait de gros bénéfices, elle te verse un dividende et le cours peut monter ; si elle fait des pertes, tu ne touches rien et le cours peut s’effondrer.

Tu achètes une **obligation** de 1 000 € à 4 % sur 5 ans émise par la même entreprise : tu reçois 40 € d’intérêts par an et tu récupères tes 1 000 € au bout de 5 ans, sauf si l’entreprise fait défaut.`,
    retenir: [
      'Action = titre de propriété → actionnaire → dividende variable → risque élevé.',
      'Obligation = titre de créance → créancier → intérêt fixé à l’avance → remboursement à l’échéance.',
      'Les deux servent au financement direct sur les marchés financiers.',
      'L’État émet des obligations, pas des actions.',
    ],
    piege: `L’obligataire **n’est pas propriétaire** de l’entreprise et le **dividende n’est pas un intérêt**. Si on te demande la « distinction juridique », la réponse attendue est : **titre de propriété** (action) contre **titre de créance** (obligation).`,
    question: {
      q: 'Quelle est la distinction juridique entre une action et une obligation ? Comment chacune est-elle rémunérée ?',
      elements: [
        'Action : titre de propriété, l’actionnaire détient une part du capital.',
        'Obligation : titre de créance, l’obligataire prête de l’argent (créancier).',
        'Rémunération : dividende (part des bénéfices, variable) contre intérêt (fixé à l’avance).',
        'Risque : plus élevé pour l’action (dépend des résultats), plus faible pour l’obligation (risque de défaut).',
        'Les deux sont des instruments du financement direct ; l’État n’émet que des obligations.',
      ],
      keywords: ['titre de propriété', 'titre de créance', 'actionnaire', 'créancier|obligataire', 'dividende|dividendes', 'intérêt|intérêts', 'risque', 'remboursement|échéance', 'capital'],
    },
    sources: [DOSSIER, FICHE],
  },
  {
    id: 'bourse',
    chapter: 'financement',
    title: 'La Bourse : marché primaire et marché secondaire',
    summary: 'Le marché primaire finance l’entreprise (émission) ; le marché secondaire rend les titres revendables (échange).',
    definition: `Le **marché primaire** est le marché des **titres émis pour la première fois** (le « neuf ») : l’argent va à l’entreprise émettrice. Le **marché secondaire** est le marché des **titres déjà émis, revendus entre investisseurs** (l’« occasion ») : l’argent va au vendeur.`,
    explication: `- **Marché primaire** : introduction en Bourse, augmentation de capital, émission d’obligations. C’est lui qui **finance directement** les entreprises (et l’État).
- **Marché secondaire** : c’est la Bourse au sens courant, où les cours varient chaque jour. Il n’apporte pas d’argent neuf à l’entreprise, mais il rend les titres **liquides** : un investisseur sait qu’il pourra revendre. Sans cette possibilité, peu d’épargnants accepteraient d’acheter des titres sur le marché primaire.

**Pourquoi les entreprises font-elles appel aux marchés plutôt qu’au seul crédit bancaire ?** Les marchés permettent de lever des **montants très importants**, de **diversifier** ses sources de financement et de dépendre moins des banques. Avec les **actions**, l’entreprise obtient des fonds qu’elle n’aura pas à rembourser.

L’histoire de la Bourse commence à **Amsterdam en 1611**, avec les actions de la Compagnie des Indes orientales (voir [[naissance-bourse]]).`,
    mecanisme: `::flow
Marché primaire : l’entreprise émet des titres et reçoit l’argent des investisseurs
Marché secondaire : les investisseurs s’échangent ces titres ; le prix (cours) varie avec l’offre et la demande
La liquidité du marché secondaire rassure les épargnants
Les épargnants acceptent plus facilement d’acheter de nouveaux titres sur le marché primaire`,
    exemple: `Une entreprise s’introduit en Bourse et vend 1 million d’actions à 20 € : elle lève 20 millions d’euros (marché primaire). Un an plus tard, un actionnaire revend 100 actions à 25 € à un autre investisseur (marché secondaire) : il réalise un gain, mais l’entreprise ne reçoit rien de cette transaction.`,
    retenir: [
      'Primaire = émission de titres neufs → finance l’entreprise.',
      'Secondaire = échange de titres existants → assure la liquidité, fixe les cours.',
      'Le primaire est le plus utile au financement, mais il ne fonctionne bien que grâce au secondaire.',
      'Les marchés permettent de lever de gros montants et de diversifier les financements.',
    ],
    piege: `Quand tu achètes une action déjà cotée, **l’entreprise ne reçoit pas un euro** : l’argent va au vendeur. Ne dis donc pas que les échanges quotidiens en Bourse « financent les entreprises » : seul le marché primaire le fait directement.`,
    question: {
      q: 'Distinguez marché primaire et marché secondaire. Lequel est le plus utile au financement des entreprises ?',
      elements: [
        'Primaire : émission de titres neufs (actions, obligations), l’argent va à l’émetteur.',
        'Secondaire : échange de titres déjà émis entre investisseurs, l’argent va au vendeur.',
        'Le primaire finance directement les entreprises.',
        'Le secondaire assure la liquidité des titres, condition pour que les épargnants achètent sur le primaire.',
        'Intérêt des marchés : gros montants, diversification, moindre dépendance aux banques.',
      ],
      keywords: ['marché primaire', 'marché secondaire', 'émission|émettre', 'titres neufs|neuf', 'liquidité|liquide', 'revendre|revente|échange', 'actions', 'obligations', 'financement'],
    },
    sources: [DOSSIER, FICHE],
  },
  {
    id: 'taux-interet',
    chapter: 'financement',
    title: 'Le taux d’intérêt, prix de l’argent',
    summary: 'L’intérêt rémunère le prêteur (revenu) et coûte à l’emprunteur (dépense) ; il compense le renoncement et le risque.',
    definition: `Le **taux d’intérêt** est le **prix à payer pour emprunter de l’argent**. Pour le **prêteur**, l’intérêt est un **revenu** ; pour l’**emprunteur**, c’est un **coût**.

::formula
Intérêts (sur un an) = capital emprunté × taux d’intérêt`,
    explication: `Pourquoi le prêteur exige-t-il un intérêt ? Le dossier donne deux raisons :
- pendant toute la durée du prêt, il **renonce à dépenser** son argent en biens et services ;
- il **ne sait pas s’il sera remboursé** : il prend un **risque**.

L’emprunteur, lui, utilise des fonds qui ne lui appartiennent pas, en espérant réaliser un **supplément de profit**. Il verse donc une compensation au prêteur pour le droit d’utiliser ses fonds.

Le taux d’intérêt « fixe le cours » du marché du crédit : c’est le prix qui équilibre l’offre et la demande de fonds (voir [[fonds-pretables]]). Plus il est élevé, moins les entreprises lancent de projets d’investissement.`,
    mecanisme: `::flow
Le prêteur renonce à consommer et prend un risque
Il exige une compensation : l’intérêt
L’emprunteur investit l’argent pour dégager un profit supplémentaire
À l’échéance, l’emprunteur rembourse le capital et verse les intérêts`,
    exemple: `Étude de cas du dossier : une amie prête **10 000 €** à un entrepreneur le 1er janvier 2023 au taux annuel de **6 %**. Le 31 décembre 2023, l’entrepreneur rembourse 10 000 € et verse :

::formula
10 000 × 0,06 = 600 € d’intérêts

Ces 600 € sont un **coût** (dépense) pour l’emprunteur et un **revenu** (rémunération du crédit) pour la prêteuse.`,
    retenir: [
      'Taux d’intérêt = prix de l’argent emprunté.',
      'Revenu pour le prêteur, coût pour l’emprunteur.',
      'Justification : renoncement à consommer + risque de non-remboursement.',
      'Intérêts = capital × taux (sur un an) ; 10 000 € à 6 % → 600 €.',
    ],
    piege: `Pense à convertir le pourcentage en décimal : 6 % = 0,06. Et ne confonds pas la **somme remboursée** (10 600 € : capital + intérêts) et le **montant des intérêts** (600 €).`,
    question: {
      q: 'Pourquoi le prêteur exige-t-il un intérêt de la part de l’emprunteur ? Illustrez par un calcul.',
      elements: [
        'Le taux d’intérêt est le prix de l’argent : revenu pour le prêteur, coût pour l’emprunteur.',
        'Le prêteur renonce à consommer pendant la durée du prêt.',
        'Il supporte un risque de non-remboursement.',
        'L’emprunteur espère un profit supplémentaire grâce aux fonds empruntés.',
        'Calcul : 10 000 € × 6 % = 600 € d’intérêts sur un an.',
      ],
      keywords: ['taux d’intérêt|taux d interet', 'prix', 'revenu', 'coût|cout', 'prêteur', 'emprunteur', 'renonce|renoncement|consommation', 'risque', '600'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'fonds-pretables',
    chapter: 'financement',
    title: 'Le marché des fonds prêtables',
    summary: 'Les épargnants offrent des fonds, les entreprises en demandent ; le taux d’intérêt d’équilibre égalise les deux.',
    definition: `Le **marché des fonds prêtables** est un **modèle simplifié** dans lequel un seul marché met en relation **ceux qui veulent prêter** (les épargnants) et **ceux qui veulent emprunter** (les entreprises qui ont des projets d’investissement). Le **prix** fixé sur ce marché est le **taux d’intérêt**.`,
    explication: `- **L’offre de fonds prêtables** vient des **épargnants** (agents à capacité de financement). Elle est **croissante** : plus le taux est élevé, plus épargner est récompensé, donc plus l’offre est forte.
- **La demande de fonds prêtables** vient des **emprunteurs** (agents à besoin de financement). Elle est **décroissante** : plus le taux est élevé, moins il y a de projets d’investissement rentables.
- **L’équilibre** (point E) est atteint au taux **r*** pour lequel la quantité offerte est égale à la quantité demandée (dans le dossier : **r* = 8 %** et **Q* = 300**).

**Hors équilibre :**
- si le taux est **inférieur** à r* (par exemple 4 %), la demande dépasse l’offre : **pénurie de fonds prêtables** ; le taux tend à monter ;
- si le taux est **supérieur** à r* (par exemple 12 %), l’offre dépasse la demande : **excédent de fonds prêtables** ; le taux tend à baisser.

**Déplacements des courbes :** si la demande augmente (plus de projets, ou un État qui emprunte massivement), la courbe de demande se déplace vers la droite et le taux d’équilibre **monte**. Si l’épargne augmente, la courbe d’offre se déplace vers la droite et le taux d’équilibre **baisse**.`,
    mecanisme: `::figure fonds-pretables`,
    exemple: `L’État lance un grand emprunt pour financer un plan de relance : la demande de fonds prêtables augmente (D se déplace en D2). Au taux initial de 8 %, il y a désormais pénurie ; le taux monte jusqu’à un nouvel équilibre plus élevé (12 % dans le graphique du dossier sur l’effet d’éviction). Les entreprises dont les projets ne sont rentables qu’à 8 % renoncent à investir : c’est l’[[effet-eviction|effet d’éviction]].`,
    retenir: [
      'Fonction du modèle : expliquer comment se forme le taux d’intérêt par la rencontre de l’épargne et de l’investissement.',
      'Offre (épargnants) croissante, demande (entreprises) décroissante avec le taux.',
      'Équilibre : quantité offerte = quantité demandée (r* = 8 %, Q* = 300 dans le dossier).',
      'Taux < r* → pénurie ; taux > r* → excédent.',
      'Demande ↑ → taux ↑ ; offre (épargne) ↑ → taux ↓.',
    ],
    piege: `Ne confonds pas **se déplacer sur la courbe** (le taux change, donc les quantités offertes et demandées changent) et **déplacer la courbe** (un autre facteur change, par exemple l’État qui emprunte : toute la courbe bouge). Et ne confonds pas pénurie et excédent : à un taux **trop bas**, l’offre est **insuffisante** → pénurie.`,
    question: {
      q: 'À quoi sert le modèle du marché des fonds prêtables ? Expliquez l’équilibre et les situations de pénurie et d’excédent.',
      elements: [
        'Modèle simplifié : un seul marché où se rencontrent épargnants (offre) et emprunteurs (demande).',
        'Le prix de ce marché est le taux d’intérêt.',
        'Offre croissante avec le taux, demande décroissante.',
        'Équilibre : quantité offerte = quantité demandée (r* = 8 %, Q* = 300).',
        'Taux de 4 % (< r*) : demande > offre → pénurie ; taux de 12 % (> r*) : offre > demande → excédent.',
      ],
      keywords: ['fonds prêtables|fonds pretables', 'épargnants|épargne', 'emprunteurs|investissement', 'offre', 'demande', 'taux d’intérêt|taux d interet', 'équilibre', 'pénurie', 'excédent'],
    },
    sources: [DOSSIER, COURS, NOTES, FICHE],
  },
  {
    id: 'taux-reel',
    chapter: 'financement',
    title: 'Taux nominal, taux réel, taux directeur et inflation',
    summary: 'Le taux réel corrige le taux nominal de l’inflation ; l’inflation favorise les emprunteurs au détriment des prêteurs.',
    definition: `- Le **taux d’intérêt nominal** est le taux **inscrit dans le contrat** de prêt.
- Le **taux d’intérêt réel** mesure le **rendement réel d’une épargne** ou le **coût réel d’un emprunt**, une fois **déduite l’inflation**.
- Le **taux directeur** est le taux **fixé par la banque centrale** (la **BCE** pour la zone euro) quand elle prête aux banques ; il influence tous les taux bancaires.

::formula
Taux d’intérêt réel ≈ taux d’intérêt nominal − taux d’inflation (anticipé)`,
    explication: `L’**inflation** (hausse générale des prix) réduit le **pouvoir d’achat** de la monnaie. Une somme remboursée plus tard permet donc d’acheter moins de biens. Pour estimer le vrai coût d’un crédit, il faut regarder le taux **réel**, pas le taux nominal.

**Au moment du prêt, l’inflation future n’est pas connue.** On estime le taux réel avec l’**inflation anticipée** ; le taux réel effectif ne se constate qu’à la fin du prêt. Il peut être **négatif** si l’inflation dépasse le taux nominal.

**Qui gagne, qui perd ?** L’inflation est **favorable aux emprunteurs** (la valeur réelle de leur dette diminue) et **défavorable aux prêteurs** (ils sont remboursés en monnaie dépréciée), surtout quand elle n’a pas été anticipée.

**Le taux directeur** : quand la BCE relève son taux, les banques se refinancent plus cher et augmentent les taux qu’elles proposent aux ménages et aux entreprises.

::note complement
La formule « nominal − inflation » est une approximation. La relation exacte est : (1 + taux nominal) = (1 + taux réel) × (1 + inflation). L’écart est négligeable avec des taux faibles, mais grandit quand ils sont élevés : avec un taux nominal de 20 % et une inflation de 15 %, l’approximation donne 5 %, la formule exacte 4,35 %.

::note complement
Mécanisme habituel : en relevant son taux directeur, la banque centrale rend le crédit plus cher, ce qui freine la demande et donc l’inflation ; en le baissant, elle soutient le crédit et l’activité (comme lors de la crise de 2008).`,
    mecanisme: `::flow
Contrat de prêt : taux nominal (exemple 8 %)
Pendant le prêt, les prix augmentent (exemple 3 %)
L’argent remboursé achète moins de biens qu’au départ
Gain réel du prêteur ≈ 8 − 3 = 5 % : l’inflation a transféré une partie du gain à l’emprunteur`,
    exemple: `**Document du dossier** : un prêt de 100 € à 4 % rapporte 104 €. Si les prix augmentent de 2 %, ces 104 € n’ont qu’un pouvoir d’achat de 102 € : taux réel ≈ 4 % − 2 % = 2 %.

**Étude de cas** : une banque prête 10 000 € pour un an à 8 % ; l’IPC augmente de 3 %.

::formula
Taux réel ≈ 8 % − 3 % = 5 %
Somme remboursée en valeur nominale = 10 000 × 1,08 = 10 800 €
Somme remboursée en valeur réelle ≈ 10 000 × 1,05 = 10 500 € (calcul exact : 10 800 ÷ 1,03 ≈ 10 485 €)

**Inflation et pouvoir d’achat** : avec 500 € d’épargne et une inflation de 2 %, un téléphone à 500 € coûtera 500 × 1,02 = **510 €** en fin d’année. Les 500 € ne suffisent plus : leur pouvoir d’achat a baissé d’environ 2 %.`,
    retenir: [
      'Nominal = taux du contrat ; réel = taux corrigé de l’inflation ; directeur = taux de la BCE.',
      'Taux réel ≈ taux nominal − taux d’inflation (anticipé).',
      'Le taux réel n’est connu qu’après coup ; on l’estime avec l’inflation anticipée. Il peut être négatif.',
      'L’inflation favorise les emprunteurs et pénalise les prêteurs.',
      'Cas : 10 000 € à 8 %, inflation 3 % → 10 800 € nominaux, environ 10 500 € réels, taux réel ≈ 5 %.',
    ],
    piege: `Le taux réel **ne s’ajoute pas** à l’inflation : on la **retranche**. Et attention au sens : une inflation plus forte que prévu **avantage l’emprunteur**, pas le prêteur.`,
    question: {
      q: 'Distinguez taux d’intérêt nominal et taux d’intérêt réel. L’inflation est-elle favorable aux prêteurs ou aux emprunteurs ?',
      elements: [
        'Taux nominal : taux inscrit dans le contrat ; taux réel : coût ou rendement corrigé de l’inflation.',
        'Taux réel ≈ taux nominal − taux d’inflation anticipé ; inconnu à la signature, il peut être négatif.',
        'Exemple : prêt à 8 % avec 3 % d’inflation → taux réel ≈ 5 % (10 800 € nominaux, environ 10 500 € réels).',
        'L’inflation réduit la valeur réelle des dettes : favorable aux emprunteurs, défavorable aux prêteurs.',
        'Taux directeur : taux de la BCE qui influence les taux pratiqués par les banques.',
      ],
      keywords: ['taux nominal|nominal', 'taux réel|reel', 'inflation', 'pouvoir d’achat|pouvoir d achat', 'anticip', 'emprunteur|emprunteurs', 'prêteur|prêteurs', 'taux directeur', 'BCE|banque centrale'],
    },
    sources: [DOSSIER, NOTES, COURS, FICHE],
  },
  {
    id: 'budget-etat',
    chapter: 'financement',
    title: 'Le budget de l’État et le solde budgétaire',
    summary: 'Recettes − dépenses : depuis la fin des années 1970, l’État français est en déficit et emprunte en émettant des obligations.',
    definition: `Le **solde budgétaire** est la différence entre les **recettes** et les **dépenses** de l’État.

::formula
Solde budgétaire = recettes − dépenses
Recettes − dépenses > 0 : excédent budgétaire ; recettes − dépenses < 0 : déficit budgétaire`,
    explication: `- **Recettes fiscales** : les impôts et taxes (TVA, impôt sur le revenu, impôt sur les sociétés, taxe sur les produits énergétiques…). **Recettes non fiscales** : les autres ressources de l’État (revenus de son patrimoine, par exemple).
- **Dépenses** : enseignement scolaire, défense, charge des engagements financiers, recherche, solidarité, sécurité…

**Projet de loi de finances 2023** (dossier) : 345,1 milliards d’euros de recettes, dont **TVA 97,4** (28 %), **impôt sur le revenu 86,9** (25 %), **impôt sur les sociétés 55,2** (16 %) ; 500,2 milliards de dépenses, dont **enseignement scolaire 60,2** et **engagements financiers de l’État 60,2** (12 % chacun), **défense 43,9** (9 %). Le **solde budgétaire** atteint **− 158,5 milliards d’euros**, soit **− 5,7 % du PIB**.

**Historique** : depuis 1978, le solde budgétaire de l’État est **négatif chaque année**. Le déficit se creuse lors des crises : début des années 1990, crise de 2008-2009, crise sanitaire (environ − 7,6 % du PIB, le niveau le plus bas du graphique).

**Comment l’État finance-t-il son déficit ?** Il **emprunte** sur les marchés financiers en **émettant des obligations d’État**, achetées par des investisseurs qu’il rembourse plus tard avec intérêts (document d du dossier, une vidéo sur ces émissions). L’accumulation des déficits forme la **dette publique**.

::note complement
Le **solde budgétaire** concerne l’État seul ; le **solde public** concerne l’ensemble des administrations publiques (État, collectivités territoriales, sécurité sociale). En France, les obligations d’État s’appellent les OAT ; l’Agence France Trésor les émet par adjudication, une forme d’enchères entre investisseurs.`,
    mecanisme: `::flow
Dépenses de l’État supérieures à ses recettes : déficit budgétaire
L’État émet des obligations sur les marchés financiers (adjudications)
Les investisseurs prêtent à l’État et reçoivent des intérêts
Chaque déficit s’ajoute à la dette publique`,
    exemple: `Calcul à partir du PLF 2023 :

::formula
345,1 − 500,2 = − 155,1 milliards d’euros
− 155,1 − 3,4 (solde des budgets annexes et comptes spéciaux) = − 158,5 milliards d’euros

L’État doit donc emprunter environ 158,5 milliards d’euros en 2023, en plus de ce qu’il emprunte pour rembourser les obligations arrivées à échéance.`,
    retenir: [
      'Solde budgétaire = recettes − dépenses ; positif = excédent, négatif = déficit.',
      'Principales recettes : TVA (28 %), impôt sur le revenu (25 %), impôt sur les sociétés (16 %).',
      'PLF 2023 : déficit de 158,5 milliards d’euros, soit 5,7 % du PIB.',
      'Déficit chaque année depuis la fin des années 1970, plus profond pendant les crises.',
      'Financement du déficit : émission d’obligations d’État → dette publique.',
    ],
    piege: `**Déficit ≠ dette.** Le déficit est un **flux** (ce qui manque sur une année) ; la dette est un **stock** (l’accumulation des emprunts passés non remboursés). Et la TVA, qui est un impôt indirect, est la première recette de l’État, devant l’impôt sur le revenu.`,
    question: {
      q: 'Comment se compose le budget de l’État et comment est financé le déficit budgétaire ?',
      elements: [
        'Recettes fiscales (TVA, impôt sur le revenu, impôt sur les sociétés) et non fiscales.',
        'Dépenses : enseignement, défense, engagements financiers, recherche, solidarité…',
        'Solde budgétaire = recettes − dépenses ; PLF 2023 : − 158,5 milliards d’euros (− 5,7 % du PIB).',
        'Déficit chronique depuis la fin des années 1970, aggravé par les crises.',
        'Financement par émission d’obligations d’État sur les marchés → hausse de la dette publique.',
      ],
      keywords: ['recettes', 'dépenses', 'solde budgétaire', 'déficit', 'excédent', 'TVA', 'obligations', 'emprunt|emprunte', 'dette publique'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'relance-budgetaire',
    chapter: 'financement',
    title: 'La politique budgétaire de relance',
    summary: 'Plus de dépenses ou moins d’impôts pour soutenir la demande, la production et l’emploi, financés par le déficit.',
    definition: `Une **politique budgétaire de relance** consiste, pour l’État, à **augmenter ses dépenses** et/ou à **baisser ses recettes** (impôts) afin de **stimuler la demande globale**, donc la production et l’emploi. Elle s’appuie sur l’analyse de [[keynes|Keynes]].`,
    explication: `**Objectif** : sortir d’une récession en soutenant la **demande globale** (consommation + investissement), ce qui relance la **production** (croissance) et fait **baisser le chômage**.

**Mesures possibles** : hausse des prestations sociales, investissements publics (grands travaux, infrastructures), aides aux entreprises, baisses d’impôts.

**Financement** : pour avoir un effet de relance, la politique doit être financée par le **déficit**, c’est-à-dire par l’**emprunt**. Si l’État augmentait les impôts du même montant, il reprendrait d’une main ce qu’il donne de l’autre.

**À moyen terme**, si la relance réussit, la croissance fait **augmenter les recettes fiscales** et la baisse du chômage **réduit les dépenses d’indemnisation** : le solde budgétaire et le solde public s’améliorent.

**Les plans de relance de 2008** (Cahiers français, 2010) : plus de **800 milliards de dollars** aux États-Unis, environ **200 milliards d’euros** en Europe. Le plan britannique soutient surtout le pouvoir d’achat des ménages (75 % des mesures), la France privilégie le soutien aux entreprises. Effets estimés : **+ 0,75 point de PIB** en 2009 et environ **+ 0,4 point** en 2010 pour la zone euro ; environ **3 millions d’emplois sauvés** aux États-Unis.`,
    mecanisme: `::flow
Hausse des dépenses publiques et/ou baisse des recettes publiques
Hausse de la demande globale (consommation + investissement)
Hausse de la production (croissance)
Baisse du chômage`,
    exemple: `En 2009, un État verse une prime à la casse pour l’achat de voitures neuves et finance des travaux de rénovation d’écoles. Les ménages achètent des voitures, les entreprises du bâtiment embauchent, les salariés embauchés consomment à leur tour : la demande se diffuse dans l’économie (effet multiplicateur).`,
    retenir: [
      'Relance = hausse des dépenses publiques et/ou baisse des impôts.',
      'Objectif : demande globale ↑ → production ↑ → chômage ↓.',
      'Financement par le déficit (emprunt), sinon l’effet est annulé.',
      'À moyen terme, la croissance améliore le solde budgétaire (plus de recettes, moins d’indemnisation).',
      '2008 : plus de 800 Md$ aux États-Unis, 200 Md€ en Europe ; + 0,75 point de PIB en 2009 dans la zone euro.',
    ],
    piege: `Une relance financée par une **hausse d’impôts équivalente** n’a presque pas d’effet. Et une relance n’est pas gratuite : elle peut provoquer un [[effet-eviction|effet d’éviction]] si l’emprunt public fait monter les taux d’intérêt.`,
    question: {
      q: 'Quel est l’objectif d’une politique de relance budgétaire ? Comment doit-elle être financée et quels sont ses effets ?',
      elements: [
        'Objectif : stimuler la demande globale pour relancer la production et réduire le chômage (logique keynésienne).',
        'Mesures : dépenses publiques (prestations, investissements publics) et baisses d’impôts.',
        'Financement par le déficit et l’emprunt, pas par une hausse d’impôts.',
        'Exemple : plans de 2008 (800 Md$ aux États-Unis, 200 Md€ en Europe, + 0,75 point de PIB en 2009).',
        'À moyen terme : amélioration du solde budgétaire si la croissance revient ; risque d’effet d’éviction.',
      ],
      keywords: ['relance', 'demande globale|demande', 'dépenses publiques', 'impôts', 'déficit', 'emprunt', 'production|croissance', 'chômage', 'Keynes|keynésien', '2008'],
    },
    sources: [DOSSIER, COURS, NOTES],
  },
  {
    id: 'effet-eviction',
    chapter: 'financement',
    title: 'L’effet d’éviction',
    summary: 'L’emprunt public fait monter les taux d’intérêt et peut évincer l’investissement privé.',
    definition: `L’**effet d’éviction** désigne la **baisse de l’investissement privé** provoquée par l’**endettement de l’État** : en empruntant massivement, l’État fait monter les taux d’intérêt et capte une partie de l’épargne au détriment des entreprises.`,
    explication: `C’est un argument de la **littérature néoclassique** contre l’endettement public et les plans de relance (Martin Anota, 2018) :
- l’État finance sa relance en **émettant des titres** ;
- les épargnants se détournent des titres des entreprises pour acheter les **titres publics**, jugés **moins risqués**, surtout en récession ;
- la **hausse de l’offre de titres** (donc de la demande de fonds prêtables) fait **monter les taux d’intérêt** ;
- les entreprises, surtout les **petites**, ont plus de mal à financer leurs investissements.

Au final, la hausse des dépenses publiques stimule la demande d’un côté, mais la dette nécessaire la déprime de l’autre : **l’effet net peut être nul, voire négatif** sur la croissance et l’emploi.

**Comment limiter l’effet d’éviction ?** La **banque centrale** peut **augmenter l’offre de monnaie** : les taux d’intérêt restent stables, l’investissement est préservé, et la relance keynésienne améliore le revenu et l’investissement (Belmkaddem, 2019).`,
    mecanisme: `::flow
Déficit budgétaire (dépenses > recettes)
Emprunt public
Concurrence accrue sur le marché des obligations (État contre entreprises)
Hausse des taux d’intérêt
Effet d’éviction : baisse de l’investissement privé

::figure eviction`,
    exemple: `Sur le graphique du dossier, la demande de fonds prêtables passe de D à D2 quand l’État emprunte : le taux d’intérêt réel passe de **8 %** à **12 %**. Une PME dont le projet rapporte 10 % par an, rentable à 8 %, ne l’est plus à 12 % : elle renonce à investir.`,
    retenir: [
      'Effet d’éviction : l’emprunt public fait monter les taux et réduit l’investissement privé.',
      'Chaîne : déficit → emprunt public → concurrence sur les obligations → taux ↑ → investissement privé ↓.',
      'Argument néoclassique contre les plans de relance : effet net possiblement nul.',
      'Sur le marché des fonds prêtables : D → D2, taux de 8 % à 12 %.',
      'Remède : la banque centrale augmente l’offre de monnaie pour stabiliser les taux.',
    ],
    piege: `L’effet d’éviction ne signifie pas que l’État « interdit » aux entreprises d’emprunter : il passe par le **prix** (le taux d’intérêt) et par le choix des épargnants. Et il touche surtout les entreprises qui ont un accès difficile au crédit, comme les PME.`,
    question: {
      q: 'Pourquoi parle-t-on d’effet d’éviction lorsque le solde budgétaire est déficitaire ? Comment la banque centrale peut-elle le limiter ?',
      elements: [
        'L’État finance son déficit en empruntant (émission d’obligations).',
        'Concurrence avec les entreprises sur le marché des obligations ; titres publics jugés moins risqués.',
        'La demande de fonds prêtables augmente → hausse des taux d’intérêt (8 % → 12 % dans le dossier).',
        'Les entreprises, surtout les PME, investissent moins : effet net de la relance possiblement nul.',
        'La banque centrale peut augmenter l’offre de monnaie pour maintenir les taux et préserver l’investissement.',
      ],
      keywords: ['effet d’éviction|effet d eviction|éviction', 'déficit', 'emprunt public|emprunt', 'obligations', 'taux d’intérêt|taux d interet|taux', 'investissement privé|investissement', 'entreprises', 'banque centrale', 'offre de monnaie|monnaie'],
    },
    sources: [DOSSIER],
  },
];
