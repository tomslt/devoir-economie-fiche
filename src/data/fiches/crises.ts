import type { Fiche } from '../types';

const DOSSIER = 'Dossier « Crises financières »';
const NOTES = 'Notes de cours (Finance.pdf)';
const COURS = 'Cours — Histoire de la pensée économique (notes)';
const FICHE = 'Fiche de révision (Word)';

export const fichesCrises: Fiche[] = [
  {
    id: 'crise-eco-fi',
    chapter: 'crises',
    title: 'Crise économique et crise financière',
    summary: 'Une crise financière touche le système financier, une crise économique l’activité réelle ; elles ne vont pas toujours ensemble.',
    definition: `- Une **crise économique** est une **dégradation brutale de l’activité** et des perspectives économiques, qui peut mener à une **récession** (baisse du PIB pendant au moins deux trimestres consécutifs) ou à une **dépression** (crise profonde et durable).
- Une **crise financière** est une **déstabilisation brutale du système financier** qui **bloque le financement de l’économie**. Elle se traduit par une chute rapide de la valeur d’actifs financiers.`,
    explication: `**Trois formes de crise financière** (dossier, P. Robert) :
- le **krach boursier** : chute brutale des cours en Bourse ;
- la **crise bancaire** : faillites ou graves difficultés des banques ;
- la **crise de change** : attaque sur la valeur d’une monnaie, dont le cours s’effondre.

**Les deux crises ne sont pas toujours concomitantes** :
- la crise des **années 1970**, qui marque la fin des Trente Glorieuses, est une crise **économique** sans être financière ;
- le **krach d’octobre 1987** est une crise **financière** sans impact sérieux sur l’économie réelle.

Mais elles sont souvent liées : jusqu’en 1929, récessions et dépressions commencent le plus souvent par une **altération de la sphère financière**, qui propage ensuite ses effets à toute l’économie.

**Pourquoi les crises financières sont-elles plus fréquentes depuis les années 1980 ?** Après 1945, le secteur financier, étroitement réglementé, connaît une longue période de calme. Depuis les années 1980, la **déréglementation financière** et la **liberté de circulation des capitaux** font augmenter leur fréquence, leur intensité et leur coût pour la collectivité.`,
    mecanisme: `**Le cycle économique** : la crise est le **point de retournement** entre l’expansion et la récession.

::figure cycle

**Le cycle financier** (economie.gouv.fr) :

::flow
Essor : les prix des actifs montent
Euphorie : tout le monde achète
Paroxysme et retournement : la crise éclate
Reflux et pessimisme : chacun vend
Déflation de la dette et restructuration des bilans`,
    exemple: `En **1929**, le krach de Wall Street (crise financière) déclenche la Grande Dépression (crise économique). En **1987**, la Bourse chute fortement en une journée, mais la production et l’emploi continuent de progresser : crise financière sans crise économique. Dans les **années 1970**, les chocs pétroliers ralentissent la croissance et font monter le chômage sans krach majeur : crise économique sans crise financière.`,
    retenir: [
      'Crise économique = dégradation brutale de l’activité (récession, voire dépression).',
      'Crise financière = déstabilisation du système financier qui bloque le financement de l’économie.',
      'Trois formes de crise financière : krach boursier, crise bancaire, crise de change.',
      'Pas toujours concomitantes : années 1970 (économique seule), 1987 (financière seule).',
      'Depuis 1980 : déréglementation et liberté des capitaux → crises financières plus fréquentes et coûteuses.',
    ],
    piege: `**Récession ≠ dépression** : la récession est une baisse du PIB sur au moins deux trimestres consécutifs ; la dépression est une crise profonde et durable (la Grande Dépression des années 1930). Et ne dis pas qu’une crise financière entraîne « toujours » une crise économique.`,
    question: {
      q: 'Distinguez crise économique et crise financière. Sont-elles toujours concomitantes ?',
      elements: [
        'Crise économique : dégradation brutale de l’activité, récession (baisse du PIB sur deux trimestres) ou dépression.',
        'Crise financière : déstabilisation du système financier qui bloque le financement ; chute de la valeur des actifs.',
        'Trois formes : krach boursier, crise bancaire, crise de change.',
        'Pas toujours concomitantes : années 1970 (économique seule), krach de 1987 (financière seule).',
        'Souvent liées : la sphère financière propage ses difficultés à l’économie réelle (1929, 2008) ; crises plus fréquentes depuis la déréglementation des années 1980.',
      ],
      keywords: ['crise économique', 'crise financière', 'récession', 'dépression', 'krach', 'crise bancaire', 'crise de change', '1987', '1970', 'déréglementation'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'naissance-bourse',
    chapter: 'crises',
    title: 'Amsterdam : la première Bourse et la tulipomanie',
    summary: 'La Compagnie des Indes orientales se finance par actions ; la Bourse d’Amsterdam (1611) les rend échangeables ; 1637, première bulle.',
    definition: `La **Compagnie néerlandaise des Indes orientales** (VOC) est une société de **commerce maritime avec l’Asie**, financée par l’émission d’**actions** auprès de nombreux investisseurs. La **Bourse d’Amsterdam** (1611) est la **première bourse d’actions** : on peut y revendre ses parts. En **1637**, la **tulipomanie** y provoque la **première crise financière spéculative**.`,
    explication: `**Pourquoi la VOC a-t-elle besoin de ce type de financement ?** Les expéditions vers l’Asie coûtent très cher, durent longtemps et sont risquées (naufrages, pertes). Aucun investisseur ne peut, seul, avancer de telles sommes ni supporter un tel risque. En divisant le capital en **actions**, la VOC réunit l’épargne de nombreux apporteurs et **répartit le risque** entre eux ; chacun reçoit une part des bénéfices (dividendes).

**Quel est l’intérêt d’une bourse d’actions ?** Elle permet aux actionnaires de **revendre leurs titres** à d’autres investisseurs quand ils le souhaitent : les actions deviennent **liquides**. Les épargnants acceptent donc plus facilement d’acheter des actions, ce qui facilite le financement des entreprises. C’est l’ancêtre du **marché secondaire** (voir [[bourse]]).

**La tulipomanie** : l’engouement pour les bulbes de tulipes s’appuie sur une **innovation financière**, le **marché à terme** (les « options », ancêtres des produits dérivés) : on fixe à l’avance le prix d’un bulbe livré plus tard. Ces contrats s’échangent plusieurs fois par jour et leur prix s’envole : au plus fort de la spéculation, un bulbe vaut **l’équivalent de 100 000 euros d’aujourd’hui**. Puis, en 1637, les cours s’effondrent : c’est le **krach**.

::note complement
La VOC est fondée en 1602. Son capital est bloqué dans l’entreprise : les actionnaires ne peuvent pas se faire rembourser par la compagnie, d’où l’importance de pouvoir revendre leurs parts à la Bourse.`,
    mecanisme: `::flow
Besoin de capitaux énormes et risqués pour le commerce lointain
Émission d’actions auprès de nombreux investisseurs (risque partagé)
Création d’une bourse où les actions s’échangent (liquidité)
L’innovation financière (marché à terme) permet de spéculer, même sur des tulipes
Bulle puis krach : la tulipomanie de 1637`,
    exemple: `Lecture du document f (indice du prix des tulipes) : l’indice reste longtemps sous 20, grimpe brutalement fin 1636 pour approcher **200** au début de 1637, puis retombe presque à zéro en quelques semaines. On retrouve toutes les phases d’une bulle : décollage, emballement, pic, effondrement (voir [[bulles]]).`,
    retenir: [
      'VOC : commerce maritime avec l’Asie, financé par actions → capitaux réunis et risque partagé.',
      'Bourse d’Amsterdam (1611) : première bourse d’actions ; elle rend les titres revendables (liquidité).',
      'Tulipomanie (1637) : première crise financière spéculative, portée par le marché à terme.',
      'Au sommet, un bulbe valait l’équivalent de 100 000 € actuels, avant un krach brutal.',
    ],
    piege: `La tulipomanie n’est pas un simple « coup de folie » sur des fleurs : elle repose sur une **innovation financière** (contrats à terme échangés plusieurs fois par jour). Ce sont des **titres** qui s’échangent, plus que des bulbes.`,
    question: {
      q: 'Comment la Compagnie des Indes orientales est-elle financée et quel est l’intérêt d’une bourse d’actions ? Illustrez la notion de bulle par la tulipomanie.',
      elements: [
        'VOC : commerce maritime avec l’Asie, coûteux, long et risqué.',
        'Financement par actions : réunir l’épargne de nombreux investisseurs et partager le risque.',
        'Bourse (Amsterdam, 1611) : les actions deviennent revendables → liquidité → financement facilité.',
        'Tulipomanie : marché à terme (options), prix multiplié jusqu’à l’équivalent de 100 000 € par bulbe.',
        'Krach de 1637 : première crise financière spéculative.',
      ],
      keywords: ['Compagnie des Indes|VOC', 'actions', 'risque', 'bourse', 'Amsterdam', '1611', 'revendre|liquidité', 'tulipe|tulipomanie', '1637', 'marché à terme|options'],
    },
    sources: [DOSSIER],
  },
  {
    id: 'bulles',
    chapter: 'crises',
    title: 'Spéculation et bulles spéculatives',
    summary: 'Une bulle se forme quand le prix d’un actif s’écarte de sa valeur fondamentale sous l’effet de la spéculation, puis éclate.',
    definition: `- La **spéculation** consiste à **acheter ou vendre** des actifs (titres, devises, matières premières, immobilier) **pour profiter d’une variation future de leur prix**, en acceptant un risque élevé de perte.
- Une **bulle spéculative** est une **hausse rapide et durable du prix d’un actif, déconnectée de sa valeur fondamentale** (bénéfices, chiffre d’affaires, endettement), portée par la spéculation.`,
    explication: `**Nicholas Kaldor** (fin des années 1930) définit le comportement spéculatif comme l’achat (ou la vente) d’un bien **en vue de le revendre (ou de le racheter) plus tard**, avec pour mobile l’**anticipation d’un changement de prix**, et non l’usage du bien. **Keynes** voyait dans la spéculation « l’activité qui consiste à prévoir la psychologie du marché ».

Les bulles se nourrissent de l’**écart croissant entre la valeur fondamentale** des actifs (actions, biens immobiliers) **et leur valeur de marché**. Les crises des marchés financiers sont essentiellement liées à leur éclatement.

Elles accompagnent souvent la diffusion d’une **nouvelle technologie** (la « railway-mania » des années 1840, la **bulle internet** des années 1990) ou d’une **innovation financière** (les produits liés aux crédits subprimes dans les années 2000). Charles Kindleberger parle de « manias ». Même si elles semblent être un « mal nécessaire », leur éclatement **gaspille des ressources productives**.

En 1720, victime de l’effondrement de la South Sea Company, **Isaac Newton** aurait déclaré pouvoir prévoir les mouvements des astres, mais pas la folie des hommes.`,
    mecanisme: `::flow
Hausse du prix d’un actif
Achats spéculatifs : on achète pour revendre plus cher
Nouvelle hausse des prix, qui attire d’autres acheteurs
Euphorie : le prix se déconnecte de la valeur réelle
Éclatement de la bulle : chacun veut vendre en même temps
Chute brutale des prix : le krach

**Les quatre phases d’une bulle** (document e) :

::figure bulle`,
    exemple: `::table
Bulle | Formation | Éclatement
Tulipomanie (1630) | Indice des prix des tulipes multiplié par environ 10 en quelques mois (jusqu’à près de 200) | Krach de 1637
Bulle internet (années 1990) | Nasdaq d’environ 800 points en 1994 à près de 5 000 en 2000 | Chute vers 1 200 points en 2001-2002
Immobilier américain (années 2000) | Indice des prix d’environ 100 en 2000 à environ 190 en 2006 | Chute vers 130 : crise des subprimes
Bitcoin | Pics vers 20 000 $ fin 2017 et plus de 60 000 $ en 2021 | Rechutes vers 20 000 $ ; « bulle potentielle »

Valeurs lues approximativement sur les graphiques du dossier.`,
    retenir: [
      'Spéculation = acheter ou vendre pour profiter d’une variation future des prix (Kaldor, Keynes).',
      'Bulle = prix déconnecté de la valeur fondamentale, porté par la spéculation.',
      'Mécanisme : hausse → achats spéculatifs → nouvelle hausse → euphorie → éclatement → krach.',
      'Quatre phases : phase cachée, prise de conscience, mania, éclatement.',
      'Exemples : tulipes (1637), bulle internet (2000), immobilier américain (2006), Bitcoin.',
    ],
    piege: `La **valeur fondamentale** n’est pas le prix de marché : c’est la valeur justifiée par les revenus futurs de l’actif (bénéfices, loyers). Une bulle, c’est justement l’**écart** entre les deux. Et la spéculation n’est pas illégale : elle devient dangereuse quand elle s’auto-entretient.`,
    question: {
      q: 'Qu’est-ce qu’une bulle spéculative ? Expliquez sa formation et son éclatement à l’aide d’un exemple.',
      elements: [
        'Spéculation : achat ou vente pour profiter d’une variation de prix anticipée (Kaldor).',
        'Bulle : hausse rapide et durable du prix, déconnectée de la valeur fondamentale.',
        'Formation : achats spéculatifs → hausse → euphorie (mania), souvent autour d’une innovation.',
        'Éclatement : retournement des anticipations → ventes massives → krach.',
        'Exemple développé : tulipomanie, bulle internet ou bulle immobilière des subprimes.',
      ],
      keywords: ['spéculation|spéculatif', 'bulle', 'valeur fondamentale', 'anticipation|anticipations', 'euphorie|mania', 'éclatement|éclate', 'krach', 'tulipe|internet|immobilier'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'mimetisme',
    chapter: 'crises',
    title: 'Mimétisme et prophéties autoréalisatrices',
    summary: 'Les investisseurs imitent la majorité ; leurs anticipations, en se réalisant, gonflent puis font éclater les bulles.',
    definition: `- Les **comportements mimétiques** (instinct grégaire) poussent les investisseurs à **imiter les décisions de la majorité** plutôt qu’à se fier à la valeur réelle des actifs.
- Une **prophétie autoréalisatrice** est une croyance qui **provoque sa propre réalisation** : parce que tout le monde anticipe une hausse (ou une baisse), tout le monde achète (ou vend), et la hausse (ou la baisse) se produit.`,
    explication: `**Le concours de beauté de Keynes** (1936) : dans un concours où il faut choisir les visages que **les autres** trouveront les plus jolis, chacun ne choisit pas selon son goût, mais selon ce qu’il pense que l’opinion moyenne pensera… Sur les marchés, on n’achète pas ce qui a de la valeur, mais ce que les autres vont acheter.

**L’exemple du cambiste** (André Orléan, 2008) : un trader pense que l’euro est sous-évalué, mais il voit cinquante intervenants vendre l’euro. S’il achète seul, il perd : il vend donc, lui aussi. Son comportement est **parfaitement rationnel**. La vraie croyance ne porte plus sur la valeur de l’euro, mais sur le fait que « chacun croit que chacun croit à la baisse ». Tous vendent, et le marché baisse effectivement : la croyance est **validée après coup**.

**La rationalité spéculative** : une bulle peut donc émerger **sans acteurs irrationnels**. Pendant la phase de boom, les achats continus font monter les cours, ce qui **valide les anticipations de hausse**. Lors du krach, les spéculateurs vendent parce qu’ils craignent une baisse plus forte, et **provoquent la baisse qu’ils anticipent**.`,
    mecanisme: `::flow
Les investisseurs anticipent une hausse et imitent ceux qui achètent
Leurs achats font effectivement monter les prix
La hausse confirme l’anticipation et attire de nouveaux acheteurs
Un signal de retournement apparaît : chacun anticipe la baisse
Tout le monde vend en même temps : la baisse se réalise (krach)`,
    exemple: `Le dessin du dossier (Herald Tribune, 27 octobre 1989) montre une salle de marché où tout le monde crie « Sell! » puis « Buy! » au même moment : la foule passe d’un excès à l’autre. La **panique bancaire** fonctionne de la même façon : si chacun croit que sa banque va faire faillite, tous retirent leur argent… et la banque fait faillite (voir [[panique-bancaire]]).`,
    retenir: [
      'Mimétisme : on imite la majorité plutôt que de se fier à la valeur réelle.',
      'Concours de beauté de Keynes : on choisit ce que les autres vont choisir.',
      'Prophétie autoréalisatrice : la croyance collective provoque l’événement anticipé (Orléan).',
      'Rationalité spéculative : il est rationnel de suivre le marché, même contre sa propre analyse.',
      'Une bulle peut donc se former et éclater sans acteurs irrationnels.',
    ],
    piege: `Le mimétisme n’est pas forcément de l’irrationalité : le cambiste d’Orléan **a raison** de vendre, sinon il perd de l’argent. C’est la somme des comportements individuellement rationnels qui produit un résultat collectif désastreux.`,
    question: {
      q: 'Pourquoi la formation et l’éclatement des bulles s’expliquent-ils par des comportements mimétiques et des prophéties autoréalisatrices ?',
      elements: [
        'Mimétisme : imiter la majorité plutôt que se fier à la valeur fondamentale (instinct grégaire).',
        'Concours de beauté de Keynes : anticiper l’opinion moyenne.',
        'Prophétie autoréalisatrice : les achats (ou ventes) provoqués par l’anticipation la valident (cambiste d’Orléan).',
        'Rationalité spéculative : suivre le marché est individuellement rationnel.',
        'Conséquence : spirale haussière auto-entretenue, puis effondrement brutal quand les anticipations se retournent.',
      ],
      keywords: ['mimétisme|mimétique|mimétiques', 'imiter|imitation', 'prophétie autoréalisatrice|autoréalisatrice|auto-réalisatrice', 'anticipation|anticipations', 'concours de beauté', 'Keynes', 'Orléan', 'rationnel|rationalité', 'krach|éclatement'],
    },
    sources: [DOSSIER, NOTES],
  },
  {
    id: 'crise-1929',
    chapter: 'crises',
    title: 'La crise de 1929 et la Grande Dépression',
    summary: 'Spéculation à crédit et surproduction, krach d’octobre 1929, faillites bancaires, chômage de masse et déflation.',
    definition: `La **crise de 1929** est une crise **financière** (krach de Wall Street en octobre 1929) qui se transforme en **crise économique mondiale** : la **Grande Dépression** des années 1930, marquée par l’effondrement de la production, le chômage de masse et la déflation.`,
    explication: `**Le contexte : la prospérité des années 1920.** Les États-Unis connaissent une forte croissance et un **boom des profits**. Mais les **salaires progressent peu** alors que l’investissement et la production explosent : c’est le **déséquilibre** entre **surproduction** et **sous-consommation**. Le **crédit** est abondant ; on achète des actions à crédit, la **spéculation boursière** s’emballe. Le crédit au secteur privé augmente plus vite que le PIB.

**Le krach.** Le **jeudi 24 octobre 1929**, la bulle éclate : tout le monde veut revendre ses actions (tes notes : 16 millions d’actions vendues, 4 milliards de dollars perdus en une journée). Les courtiers réclament le remboursement des prêts consentis à leurs clients.

**La panique bancaire.** Les déposants se ruent pour retirer leur argent. Les banques qui ne récupèrent pas leurs prêts font faillite ; celles qui restent ouvertes augmentent leurs taux : c’est l’**arrêt du crédit**.

**La Grande Dépression.** La production chute, les entreprises font faillite, le chômage explose, les prix baissent (**déflation**), ce qui alourdit encore les dettes. « La crise nourrit la crise ».

**L’internationalisation.** Les capitaux américains placés à l’étranger sont **rapatriés** ; la crise touche l’Europe (en Allemagne, les banques ferment), le commerce mondial s’effondre.

**Les conséquences sociales et politiques** : misère des fermiers et des chômeurs (photographie de Dorothea Lange, 1936), **révoltes populaires** (Cuba, Angleterre, Belgique, grèves en France, manifestations d’anciens combattants à Washington réclamant leurs primes).

**Les réponses** : le **New Deal** de Roosevelt (fermeture temporaire des banques, grands travaux, soutien à l’activité) puis l’analyse de **Keynes** (1936), qui justifie l’intervention de l’État.`,
    mecanisme: `::flow
Prospérité, profits élevés, crédit abondant
Salaires en faible hausse, production en forte hausse : surproduction et sous-consommation
Spéculation boursière à crédit, puis krach d’octobre 1929
Faillites bancaires et arrêt du crédit
Baisse de la demande et de la production, faillites d’entreprises
Chômage, baisse des revenus, déflation : la crise nourrit la crise
Rapatriement des capitaux : internationalisation de la crise

**Le schéma du dossier, complété** (proposition de correction) :

::table
Case du schéma | Réponse proposée
Sous « Salaires » | Faible hausse des salaires
Sous « Investissements » | Forte hausse de la production
« … et sous-consommation » | Surproduction et sous-consommation
« … boursier » | Krach boursier
« Production … d’entreprises » | Baisse de la production, faillites d’entreprises
« … bancaires » | Faillites bancaires
« … de la crise » | Internationalisation (mondialisation) de la crise`,
    exemple: `**Les indicateurs** (lecture des documents e à j ; valeurs approximatives) :

::table
Indicateur | Évolution | Taux de variation
Dow Jones 1920-1929 | indice 100 → environ 350 | environ + 250 %
Dow Jones 1929-1932 | environ 350 → environ 50 | environ − 85 %
Crédit au secteur privé 1920-1929 | environ 105 → 162 Md$ | environ + 54 %
PIB 1920-1929 (doc. g) | 72 → 105 Md$ | environ + 46 %, soit un écart d’environ 8 points avec le crédit
PIB réel 1929-1933 (doc. f) | environ 820 → 600 Md$ de 1999 | environ − 27 %
Chômage 1929-1933 | environ 3 % → 25 % | environ + 22 points
Prix à la consommation 1931-1933 | variation sur 12 mois autour de − 10 % | déflation d’environ 10 % par an
Production industrielle mondiale 1929-1932 | indice 100 → environ 70 | environ − 30 %
Commerce international 1929-1932 | indice 100 → environ 74 | environ − 26 %

::note divergence
Tes notes calculent « 350 − 100 / 100 = 50 % » : le bon résultat est (350 − 100) ÷ 100 × 100 = **+ 250 %**. Pour 1929-1933, « 50 − 350 / 350 = 85 % » doit être écrit **− 85,7 %** (c’est une baisse). Tes notes indiquent aussi « 15 % de chômage en 1929 » : le graphique du dossier montre environ 3 % en 1929 et 25 % en 1933.`,
    retenir: [
      'Causes : surproduction et sous-consommation, crédit abondant, spéculation boursière à crédit.',
      'Krach : jeudi 24 octobre 1929 ; Dow Jones divisé par 7 environ entre 1929 et 1932.',
      'Transmission : panique bancaire, faillites, arrêt du crédit, baisse de la demande et de la production.',
      'Grande Dépression : chômage de 3 % à 25 %, déflation d’environ 10 % par an, PIB réel − 27 %.',
      'Mondialisation de la crise ; réponses : New Deal et pensée keynésienne.',
    ],
    piege: `La crise de 1929 n’est pas « seulement » un krach : ce qui la rend si grave, c’est la **chaîne** krach → faillites bancaires → arrêt du crédit → déflation, et l’**absence d’intervention rapide** des pouvoirs publics au départ. Attention aussi aux signes : une baisse s’écrit avec un **moins** (− 85,7 %).`,
    question: {
      q: 'Expliquez le déroulement de la crise de 1929 et ses conséquences économiques et sociales.',
      elements: [
        'Contexte : prospérité des années 1920, surproduction et sous-consommation, crédit et spéculation (Dow Jones + 250 %).',
        'Krach du 24 octobre 1929 (Jeudi noir) : éclatement de la bulle boursière.',
        'Panique bancaire et faillites → arrêt du crédit → baisse de la demande et de la production.',
        'Grande Dépression : chômage 3 % → 25 %, déflation, PIB réel − 27 %, production mondiale − 30 %.',
        'Internationalisation (rapatriement des capitaux), conséquences sociales, réponses : New Deal, Keynes.',
      ],
      keywords: ['1929', 'krach', 'spéculation', 'crédit', 'surproduction', 'panique bancaire|faillites bancaires', 'chômage', 'déflation', 'Grande Dépression', 'New Deal|Roosevelt'],
    },
    sources: [DOSSIER, NOTES, COURS, FICHE],
  },
  {
    id: 'subprimes',
    chapter: 'crises',
    title: 'La crise des subprimes (2007-2008)',
    summary: 'Des crédits immobiliers risqués, titrisés et diffusés dans le monde : la bulle immobilière éclate et paralyse le système bancaire.',
    definition: `Les **subprimes** sont des **crédits immobiliers risqués** accordés à des ménages américains peu solvables. La **crise des subprimes** commence en 2007 avec la multiplication des **défauts de paiement**, devient une **crise financière mondiale** en 2008 (faillite de Lehman Brothers) puis une **crise économique** (la « Grande Récession »).`,
    explication: `**Le contexte** : aux États-Unis, une **bulle immobilière** se forme (l’indice des prix passe d’environ 100 en 2000 à environ 190 en 2006). Les banques accordent massivement des prêts, y compris à des ménages fragiles, en pariant sur la hausse continue des prix : la maison sert de garantie. Les crédits sont **titrisés** et revendus dans le monde entier (voir [[titrisation]]).

**Le retournement** : trop de maisons sont sur le marché, les prix baissent et les taux remontent. Les ménages ne peuvent plus rembourser : **prêts impayés et saisies**. Les pertes se diffusent aux banques et aux investisseurs qui détenaient les titres.

**La crise financière** : les fonds propres des banques s’épuisent, plusieurs **font faillite** (Washington Mutual, Wachovia, **Lehman Brothers**). La **confiance disparaît** entre banques, qui cessent de se prêter : c’est le **gel du crédit**.

**La crise économique** : crédit plus rare et plus cher pour les entreprises, investissements en baisse, chômage en hausse, effondrement des marchés boursiers, baisse de la consommation et du commerce mondial.`,
    mecanisme: `**Le schéma du dossier, complété** (proposition de correction) :

::flow
Trop de maisons sur le marché
Baisse du prix des maisons (éclatement de la bulle immobilière, patrimoine des ménages en baisse)
Incapacité de rembourser le crédit (mauvaises décisions de prêt, hausse des taux)
Prêts impayés et saisies
Pertes bancaires (sur les crédits hypothécaires et sur les titres garantis par des hypothèques, les MBS)
Épuisement des fonds propres : les banques font faillite (Washington Mutual, Wachovia, Lehman Brothers)
Crise de liquidité pour les entreprises (crédits plus difficiles à obtenir, taux plus élevés)
Effets négatifs sur l’économie : investissement en baisse, hausse du chômage, chute des Bourses

**Réponses du gouvernement et de la banque centrale** : taux d’intérêt plus bas et prêts accrus de la banque centrale ; **plan de relance budgétaire** (Economic Stimulus Act) ; aide aux propriétaires (Hope Now Alliance, Housing and Economic Recovery Act) ; sauvetages exceptionnels (Fannie Mae et Freddie Mac, Bear Stearns, Northern Rock) ; **sauvetage du système bancaire** (Emergency Economic Stabilization Act de 700 milliards de dollars, recapitalisation des banques).`,
    exemple: `**Les indicateurs** (lecture des documents l à q ; valeurs approximatives) :

::table
Indicateur | Évolution | Taux de variation
Dow Jones 2008-2009 | environ 12 000 → 6 000-6 500 points | environ − 50 %
Croissance des crédits aux particuliers 2002-2006 | environ 6 % → 12 % par an | environ + 6 points
PIB réel des États-Unis 2008-2009 | indice 100 → environ 96 | environ − 4 %
Faillites au pic | environ 157 banques (2010), environ 950 000 entreprises (2008) | —
Chômage 2008-2010 | environ 5 % → 10 % | environ + 5 points (il double)
Production industrielle mondiale 2008-2009 | 86 → 74 | environ − 14 %
Commerce mondial 2008-2009 | 84 → 68 | environ − 19 %

Le PIB américain retrouve son niveau d’avant-crise vers 2011 ; celui de la zone euro seulement vers 2015 (Piketty : « une si longue récession »).`,
    retenir: [
      'Subprimes = crédits immobiliers risqués à des ménages peu solvables, dans une bulle immobilière.',
      'Titrisation : les risques sont diffusés dans tout le système financier mondial.',
      'Retournement : baisse des prix immobiliers → défauts → pertes bancaires → faillites (Lehman, 2008).',
      'Gel du crédit → crise économique : PIB américain − 4 %, chômage de 5 % à 10 %, commerce mondial − 19 %.',
      'Réponses rapides : baisse des taux, plans de relance, sauvetages et recapitalisations bancaires.',
    ],
    piege: `La crise des subprimes ne se limite pas aux ménages qui ne remboursent plus : sans la **titrisation**, les pertes seraient restées concentrées dans quelques banques américaines. C’est la **diffusion** et l’**opacité** des risques qui en ont fait une crise mondiale.`,
    question: {
      q: 'Expliquez les causes et le déroulement de la crise des subprimes de 2008.',
      elements: [
        'Bulle immobilière américaine (prix ×1,9 entre 2000 et 2006) et crédits subprimes à des ménages peu solvables.',
        'Titrisation : crédits transformés en titres et diffusés dans le monde.',
        'Retournement : baisse des prix, défauts de paiement, saisies → pertes des banques et des investisseurs.',
        'Faillites bancaires (Lehman Brothers), crise de confiance, gel du crédit.',
        'Crise économique (PIB − 4 %, chômage ×2, commerce mondial − 19 %) et réponses publiques (relance, sauvetages).',
      ],
      keywords: ['subprimes', 'crédits immobiliers|crédit immobilier', 'bulle immobilière', 'titrisation', 'défaut|défauts', 'Lehman', 'faillite|faillites', 'confiance', 'crédit', 'chômage'],
    },
    sources: [DOSSIER, NOTES, FICHE],
  },
  {
    id: 'titrisation',
    chapter: 'crises',
    title: 'La titrisation',
    summary: 'Transformer des crédits en titres revendables : la banque se débarrasse du risque, qui se diffuse dans tout le système.',
    definition: `La **titrisation** consiste à **transformer des crédits** (des créances) **en titres financiers** que l’on peut **revendre** à des investisseurs.`,
    explication: `**Le mécanisme** (schéma du dossier) :
1. Une **banque** accorde des crédits (ici, des crédits immobiliers).
2. Elle **cède ses créances** à un organisme de titrisation (un **SPV**, véhicule créé pour l’occasion).
3. Les créances sont **regroupées**, puis **émises sous forme de titres** (ABS, MBS, CDO…).
4. Ces titres sont achetés par des **investisseurs institutionnels** (fonds spéculatifs, fonds de pension), qui revendent eux-mêmes des parts à des banques, des collectivités locales, des particuliers…

**Pourquoi la titrisation a-t-elle aggravé la crise de 2008 ?**
- **La banque ne garde plus le risque** : elle est moins incitée à vérifier la solvabilité des emprunteurs, donc elle multiplie les prêts risqués.
- **Les risques sont diffusés** à de très nombreux investisseurs dans le monde entier : quand les ménages américains cessent de rembourser, les pertes touchent des institutions partout.
- **Les produits sont opaques** : en mélangeant des crédits sains et des crédits toxiques, personne ne sait plus qui détient quoi. La **confiance** disparaît et les banques cessent de se prêter.
- **Les règles prudentielles sont contournées** : en sortant les crédits de leur bilan, les banques échappent en partie aux ratios de solvabilité (voir [[regulation-bale]]).`,
    mecanisme: `::figure titrisation`,
    exemple: `Une banque de Floride accorde 1 000 crédits subprimes, les vend à un SPV qui en fait des titres MBS. Un fonds de pension néerlandais, une banque allemande et une commune française en achètent des parts, attirés par un rendement élevé. En 2007, les emprunteurs de Floride font défaut : ce sont ces acheteurs lointains qui subissent les pertes, sans même savoir précisément ce qu’ils détiennent.`,
    retenir: [
      'Titrisation = transformer des crédits en titres financiers revendables.',
      'Banque → SPV (organisme de titrisation) → titres (ABS, MBS, CDO) → investisseurs.',
      'Avantage pour la banque : elle se libère du risque et peut prêter davantage.',
      'Aggravation de la crise : prêts plus risqués, diffusion mondiale des risques, opacité, perte de confiance.',
    ],
    piege: `La titrisation **ne fait pas disparaître le risque** : elle le **déplace** et le **disperse**. Dire « la titrisation a réduit les risques » est faux dans le cas des subprimes : elle a surtout rendu les risques invisibles.`,
    question: {
      q: 'Pourquoi la titrisation des crédits immobiliers subprimes a-t-elle contribué à l’aggravation de la crise de 2008 ?',
      elements: [
        'Définition : transformer des crédits en titres financiers revendables.',
        'Mécanisme : banque → SPV → titres (MBS, CDO) → investisseurs du monde entier.',
        'La banque ne porte plus le risque → moindre vigilance → plus de crédits risqués.',
        'Diffusion des risques dans tout le système financier mondial → contagion.',
        'Opacité → crise de confiance, gel du marché interbancaire ; contournement des ratios prudentiels.',
      ],
      keywords: ['titrisation', 'titres', 'créances|crédits', 'SPV|organisme de titrisation', 'MBS|CDO|ABS', 'investisseurs', 'risque|risques', 'diffusion|diffusés|contagion', 'confiance|opacité'],
    },
    sources: [DOSSIER, FICHE],
  },
  {
    id: 'panique-bancaire',
    chapter: 'crises',
    title: 'Panique bancaire et faillites en chaîne',
    summary: 'Le bank run : des retraits massifs qui font tomber une banque ; l’effet domino : une faillite qui en entraîne d’autres.',
    definition: `- Une **panique bancaire** (« **bank run** », ruée bancaire) est un phénomène où les clients **retirent massivement leur argent** d’une banque, par peur qu’elle fasse faillite.
- Les **faillites bancaires en chaîne** (« **effet domino** » ou **effet de contagion**) se produisent quand la faillite d’une banque met en difficulté les autres, auxquelles elle est liée.`,
    explication: `**Pourquoi une banque ne peut-elle pas rendre tout l’argent d’un coup ?** Les banques ne conservent pas l’argent déposé : elles le **prêtent** ou le **placent** (en obligations, par exemple). Lors d’un bank run, elles doivent vendre leurs actifs en urgence, souvent **à perte**, ce qui aggrave leur situation : c’est un **cercle vicieux**. C’est une **prophétie autoréalisatrice** : la peur de la faillite provoque la faillite.

Exemples : la crise de **1929**, la **Grèce en 2015**, **Northern Rock** (Royaume-Uni), victime emblématique de la crise bancaire de l’été 2007 et nationalisée en février 2008, et la **Silicon Valley Bank** en 2023 (près de 1,8 milliard de dollars perdus en vendant des obligations à perte ; les retraits se faisaient surtout en ligne).

**L’effet domino en 2008** :
- mars : le fonds spéculatif Carlyle Capital fait défaut sur 16,6 milliards de dollars et entraîne la banque **Bear Stearns**, sauvée par son rachat par JP Morgan, organisé par le Trésor américain et la Réserve fédérale ;
- juillet-septembre : **Freddie Mac et Fannie Mae**, qui détiennent ou garantissent 5 200 milliards de dollars de créances hypothécaires (plus de 40 % du crédit immobilier américain), sont mises sous tutelle publique le 7 septembre ;
- 12 septembre : **Merrill Lynch** est rachetée par Bank of America, mais **Lehman Brothers** ne trouve pas de repreneur et le secrétaire au Trésor Henry Paulson la laisse faire faillite pour ne pas laisser croire que les banques seront toujours sauvées ;
- conséquences : chute de tous les marchés mondiaux, défiance entre banques, et l’assureur **AIG** au bord de la faillite, car il avait vendu des **Credit Default Swaps** (assurances contre le défaut) sur des obligations Lehman Brothers.`,
    mecanisme: `::flow
Rumeur ou mauvaise nouvelle : les déposants craignent une faillite
Retraits massifs (bank run)
La banque vend ses actifs en urgence, à perte
Ses pertes confirment la peur : nouveaux retraits, puis faillite
Les banques qui lui avaient prêté subissent des pertes : effet domino`,
    exemple: `En 2007, des files d’attente se forment devant les agences de Northern Rock : chacun veut retirer son argent avant les autres. Même un client confiant a intérêt à retirer ses économies s’il pense que les autres vont le faire. La banque, qui avait prêté cet argent à long terme, ne peut faire face : elle est nationalisée en février 2008.`,
    retenir: [
      'Bank run : retraits massifs par peur de la faillite → ventes d’actifs à perte → faillite.',
      'C’est une prophétie autoréalisatrice (1929, Northern Rock 2007-2008, Grèce 2015, SVB 2023).',
      'Effet domino : les banques sont liées entre elles, une faillite en entraîne d’autres.',
      '2008 : Bear Stearns, Fannie Mae et Freddie Mac, faillite de Lehman Brothers, AIG au bord du gouffre.',
    ],
    piege: `Une banque victime d’un bank run peut être **solvable** (ses actifs valent plus que ses dettes) mais **illiquide** (elle ne peut pas transformer ses actifs en argent assez vite). La panique transforme un problème de liquidité en faillite.`,
    question: {
      q: 'Comment expliquez-vous le phénomène de panique bancaire et celui des faillites bancaires en chaîne ? Illustrez par la crise de 2008.',
      elements: [
        'Bank run : retraits massifs des déposants par peur de la faillite.',
        'Les banques prêtent et placent les dépôts → ventes d’actifs à perte → cercle vicieux.',
        'Prophétie autoréalisatrice : la peur de la faillite provoque la faillite (Northern Rock).',
        'Effet domino : interdépendance des banques ; une faillite en provoque d’autres.',
        '2008 : Bear Stearns, Fannie Mae et Freddie Mac, faillite de Lehman Brothers, AIG et les CDS.',
      ],
      keywords: ['bank run|panique bancaire|ruée', 'retraits', 'déposants|dépôts', 'faillite|faillites', 'prophétie autoréalisatrice|autoréalisatrice', 'effet domino|contagion', 'Lehman', 'Northern Rock', 'AIG'],
    },
    sources: [DOSSIER],
  },
  {
    id: 'credit-crunch',
    chapter: 'crises',
    title: 'Contraction du crédit et effets de richesse',
    summary: 'La crise financière gagne l’économie réelle par le « credit crunch » et par la hausse de l’épargne des ménages appauvris.',
    definition: `- La **contraction du crédit** (« **credit crunch** ») est la **forte baisse des crédits accordés** par les banques aux ménages et aux entreprises.
- L’**effet de richesse négatif** : quand la valeur de leur patrimoine baisse, les ménages se sentent appauvris et **épargnent davantage** pour compenser, au détriment de leur consommation.`,
    explication: `**Premier canal : le credit crunch** (Couderc et Montel-Dumont, 2012) :
- les banques ont du mal à trouver des **liquidités** et des **fonds propres** : elles prêtent moins ;
- le **coût des emprunts augmente** : les créanciers exigent des **primes de risque** plus élevées à cause de la crise de confiance ;
- les **PME** souffrent les premières : les banques préfèrent les emprunteurs les moins risqués (États, grandes entreprises) ;
- sans crédit, les **ménages réduisent leurs dépenses** et les **entreprises reportent ou annulent leurs investissements**, voire font faillite faute de trésorerie.

**Deuxième canal : la montée de l’épargne privée** (Denis Clerc, 2009) :
- **effet de richesse négatif** : aux États-Unis, la crise a amputé le patrimoine des ménages d’environ 10 %, soit environ 1 500 milliards de dollars ; ils épargnent pour compenser ;
- **épargne de précaution** : face aux difficultés, ménages et entreprises se constituent un **matelas de sécurité** et évitent de s’endetter.

**Pourquoi cette épargne ne relance-t-elle pas l’investissement ?** Pour les néoclassiques, plus d’épargne devrait financer plus d’investissement. Mais en crise, la prudence domine : les entreprises n’investissent pas, faute de débouchés. Au lieu de stimuler l’investissement, l’épargne **freine la demande**, comme l’avait montré Keynes.`,
    mecanisme: `::flow
Crise financière : pertes des banques, crise de confiance
Les banques prêtent moins et plus cher (credit crunch)
Le patrimoine des ménages baisse : effet de richesse négatif, épargne de précaution
Consommation et investissement reculent
Production en baisse, faillites, chômage : l’économie réelle est touchée

::table
Effet de richesse | Valeur du patrimoine | Conséquence
Positif | En hausse | La consommation augmente
Négatif | En baisse | L’épargne augmente, la consommation recule`,
    exemple: `Document d (Federal Reserve) : le flux mensuel de nouveaux crédits à la consommation aux États-Unis passe d’environ **+ 120 milliards de dollars** en janvier 2008 à environ **− 220 milliards** en mai 2009. Un flux négatif signifie que les remboursements dépassent les nouveaux crédits : l’encours de crédit diminue. Les ménages ne peuvent plus acheter à crédit une voiture ou des meubles : les ventes chutent, les usines produisent moins.`,
    retenir: [
      'Credit crunch : banques sans liquidités ni fonds propres → moins de crédits, plus chers.',
      'Les PME sont touchées en premier ; ménages et entreprises réduisent dépenses et investissements.',
      'Effet de richesse négatif : patrimoine ↓ → épargne ↑ (patrimoine américain − 10 %, 1 500 Md$).',
      'Épargne de précaution : constitution d’un matelas de sécurité.',
      'Cette épargne freine la demande au lieu de financer l’investissement (analyse keynésienne).',
    ],
    piege: `Plus d’épargne n’est pas toujours une bonne nouvelle : en crise, elle **réduit la demande** et aggrave la récession. Et le credit crunch touche d’abord les **PME**, pas les grandes entreprises, qui peuvent se financer sur les marchés.`,
    question: {
      q: 'Comment une crise financière se transmet-elle à l’économie réelle ?',
      elements: [
        'Contraction du crédit : banques fragilisées → moins de prêts, taux plus élevés (primes de risque).',
        'PME pénalisées ; ménages et entreprises réduisent consommation et investissement ; faillites.',
        'Effet de richesse négatif : baisse du patrimoine → hausse de l’épargne.',
        'Épargne de précaution → baisse de la demande (Keynes).',
        'Autres canaux : baisse du prix du collatéral et ventes forcées ; déflation par la dette.',
      ],
      keywords: ['contraction du crédit|credit crunch', 'banques', 'taux|prime de risque', 'PME', 'effet de richesse', 'patrimoine', 'épargne de précaution|épargne', 'consommation', 'investissement', 'chômage|faillites'],
    },
    sources: [DOSSIER],
  },
  {
    id: 'deflation-dette',
    chapter: 'crises',
    title: 'Collatéral, ventes forcées et déflation par la dette',
    summary: 'Quand le prix des garanties chute, les débiteurs vendent en urgence, ce qui fait encore baisser les prix : la spirale de Fisher.',
    definition: `- Un **collatéral** est une **garantie financière** (titres, espèces, or, immeubles…) dont bénéficie un **créancier** pour se protéger contre le **risque de défaut** de son débiteur : en cas de défaillance, il peut conserver et vendre ces actifs.
- La **déflation par la dette** (« debt-deflation », Irving Fisher) est la spirale par laquelle l’**effort de désendettement** provoque une **baisse des prix**, qui **alourdit encore le poids des dettes**.`,
    explication: `**Le cercle vicieux du collatéral** (Sinapi, Piégay, Desmedt, 2010) : après l’éclatement d’une bulle, tout le monde vend. Le prix des actifs chute, donc la valeur des **garanties** diminue et le **poids de la dette dans les bilans augmente**. Si la valeur du collatéral passe **sous le seuil de garantie prévu**, l’emprunteur est contraint de **vendre ses titres dans la précipitation** (ventes forcées), ce qui fait encore baisser les prix.

Les bilans des entreprises, des banques et des institutions financières sont **interdépendants** : les faillites se propagent, et les entreprises privées de liquidités doivent vendre à leur tour.

**La spirale déflationniste** (Betancourt et Vila, 2015) : quand les agents anticipent une baisse des prix,
- les **producteurs** reportent leurs investissements (pourquoi produire ce qui se vendra moins cher ?) ;
- les **débiteurs**, surtout des entreprises, réduisent leurs dépenses ;
- les **consommateurs** reportent leurs achats pour profiter de prix plus bas ;
- l’effet de richesse négatif renforce la baisse de la consommation.

Le chiffre d’affaires des producteurs chute, ils licencient, la demande baisse encore. La baisse des prix fait aussi **monter les taux d’intérêt réels** : les dettes pèsent plus lourd.`,
    mecanisme: `::flow
Éclatement de la bulle
Nécessité de se désendetter
Ventes forcées d’actifs
Chute du prix des actifs (déflation) et du prix du collatéral
Hausse du poids de la dette dans les bilans
Nouvelles ventes forcées, puis faillites des entreprises, banques et institutions financières

**Le cercle vicieux déflationniste** :

::figure spirale`,
    exemple: `Un ménage a acheté une maison de 300 000 € avec un crédit de 280 000 €, la maison servant de garantie. Les prix immobiliers baissent de 20 % : la maison ne vaut plus que 240 000 €, moins que la dette. La banque exige de nouvelles garanties ou saisit le bien et le revend vite, à bas prix : les prix du quartier baissent encore, ce qui fragilise d’autres emprunteurs.`,
    retenir: [
      'Collatéral = garantie (titres, espèces, immeubles) qui protège le créancier contre le défaut.',
      'Baisse des prix des actifs → baisse du collatéral → ventes forcées → nouvelle baisse : cercle vicieux.',
      'Bilans interdépendants : les faillites se propagent.',
      'Déflation par la dette (Fisher) : se désendetter fait baisser les prix, ce qui alourdit les dettes.',
      'Anticipations de baisse des prix → reports d’achats et d’investissements → dépression durable.',
    ],
    piege: `En déflation, les prix baissent mais **les dettes, elles, ne baissent pas** : leur poids réel augmente. C’est pourquoi la déflation est si dangereuse pour une économie endettée, et pourquoi on ne peut pas dire qu’une baisse des prix est toujours une bonne nouvelle pour les consommateurs.`,
    question: {
      q: 'Montrez comment l’effort de désendettement peut entraîner l’économie dans une spirale de baisse des prix et de contraction de l’activité.',
      elements: [
        'Collatéral : garantie du créancier contre le défaut du débiteur.',
        'Éclatement de la bulle → besoin de désendettement → ventes forcées d’actifs.',
        'Chute du prix des actifs et du collatéral → hausse du poids de la dette → nouvelles ventes.',
        'Déflation : anticipations de baisse → reports d’achats et d’investissements → licenciements.',
        'Hausse des taux réels et faillites en chaîne → dépression durable (Irving Fisher).',
      ],
      keywords: ['collatéral|garantie', 'désendettement', 'ventes forcées', 'prix des actifs', 'déflation', 'poids de la dette|dette', 'anticipation|anticipations', 'Fisher', 'faillites|faillite'],
    },
    sources: [DOSSIER],
  },
  {
    id: 'comparaison-1929-2008',
    chapter: 'crises',
    title: 'Comparer les crises de 1929 et de 2008',
    summary: 'Même logique de bulle et de crédit, mais une crise de 2008 plus courte et moins profonde grâce à une réponse rapide.',
    definition: `Les crises de **1929** et de **2008** partagent le même schéma : une **bulle** alimentée par le **crédit**, un **krach**, des **faillites bancaires**, puis une **crise économique mondiale**. Mais la crise de 2008 a été **moins profonde et plus courte**.`,
    explication: `::table
Critère | Crise de 1929 | Crise de 2008
Origine | Bulle boursière, surproduction et sous-consommation | Bulle immobilière, crédits subprimes
Rôle du crédit | Achats d’actions à crédit, crédit privé + 54 % en 1920-1929 | Crédits risqués aux ménages, titrisation
Marchés financiers | Krach d’octobre 1929, Dow Jones − 85 % | Dow Jones − 50 %, faillite de Lehman Brothers
Banques | Paniques et faillites en série | Sauvetages, nationalisations, recapitalisations
Conséquences économiques | PIB réel − 27 %, déflation d’environ 10 % par an | PIB américain − 4 %, quasi-stabilité des prix
Conséquences sociales | Chômage de 3 % à 25 % aux États-Unis, misère, révoltes | Chômage de 5 % à 10 % ; 13 millions de chômeurs en plus dans l’OCDE
Propagation | Rapatriement des capitaux, effondrement du commerce | Titrisation mondiale, commerce mondial − 19 %
Réponse publique | Tardive (New Deal à partir de 1933) | Immédiate : banques centrales, relance, sauvetages, G20

**Nombre de mois entre le début de la crise et le point bas** (documents r à u, lecture approximative) :

::table
Indicateur mondial | 1929 | 2008
Marché boursier | point bas vers 30 % de la valeur initiale après environ 36 mois | point bas vers 50 % après environ 11 mois
Commerce mondial | environ − 31 % après environ 39 mois | environ − 20 % après environ 14 mois
Production industrielle | environ − 39 % après environ 37 mois | environ − 12 % après environ 10 mois
Prix à la consommation | baisse continue, environ − 12 % en 20 mois | légère baisse passagère, retour au niveau initial en un an`,
    mecanisme: `**Pourquoi la reprise a-t-elle été plus rapide après 2008 ?** Les pouvoirs publics ont tiré les leçons de 1929 :

::flow
Les banques centrales baissent leurs taux et prêtent massivement : le crédit ne s’effondre pas totalement
Les États sauvent et recapitalisent les banques : on évite la cascade de faillites de 1930-1933
Des plans de relance soutiennent la demande (plus de 800 Md$ aux États-Unis, 200 Md€ en Europe)
Les pays coordonnent leur réponse (G20 de Washington, novembre 2008)
La déflation et la spirale de la dette sont évitées : reprise dès 2009-2010`,
    exemple: `Le contraste est net sur la production industrielle mondiale : après la crise de 1929, elle baisse pendant plus de trois ans et perd près de 40 % ; après 2008, elle touche son point bas au bout d’une dizaine de mois (− 12 %) puis remonte. Nuance : la **zone euro** a connu une reprise beaucoup plus lente que les États-Unis (PIB revenu à son niveau de 2007 seulement vers 2015).`,
    retenir: [
      'Points communs : bulle, crédit excessif, krach, faillites bancaires, propagation mondiale.',
      'Différences : 2008 moins profonde (production − 12 % contre − 39 %) et plus courte (10-14 mois contre 3 ans).',
      '1929 : déflation et chômage de 25 % ; 2008 : pas de déflation durable, chômage doublé (≈ 10 %).',
      'Reprise plus rapide grâce aux leçons de 1929 : banques centrales, sauvetages, relance keynésienne, coordination.',
    ],
    piege: `Ne dis pas que 2008 a été « une petite crise » : elle a provoqué 13 millions de chômeurs supplémentaires dans l’OCDE, une hausse moyenne de 80 % des déficits publics et une récession très longue en zone euro. Elle a été **moins grave que 1929**, ce n’est pas la même chose.`,
    question: {
      q: 'Comparez les crises de 1929 et de 2008. Comment expliquer la reprise plus rapide après 2008 ?',
      elements: [
        'Points communs : bulle (boursière / immobilière), crédit excessif, krach, faillites bancaires, crise mondiale.',
        'Profondeur : production industrielle − 39 % contre − 12 % ; chômage 25 % contre 10 % aux États-Unis.',
        'Durée : point bas après environ 3 ans en 1929, environ un an en 2008 ; déflation en 1929 seulement.',
        'Réponses : tardives et orthodoxes en 1929 ; immédiates en 2008 (taux bas, sauvetages, relance, G20).',
        'Nuance : reprise lente en zone euro, coût élevé pour les finances publiques.',
      ],
      keywords: ['1929', '2008', 'bulle', 'crédit', 'krach', 'faillites', 'déflation', 'chômage', 'banque centrale|banques centrales', 'relance|plan de relance'],
    },
    sources: [DOSSIER],
  },
  {
    id: 'risque-systemique',
    chapter: 'crises',
    title: 'Risque systémique, aléa moral et « too big to fail »',
    summary: 'Les banques trop grosses pour faire faillite prennent plus de risques, car elles savent que l’État les sauvera.',
    definition: `- Le **risque systémique** est le risque qu’une difficulté dans **une** banque entraîne des problèmes dans **tout le système financier**.
- L’**aléa moral** désigne le fait qu’une banque **prend davantage de risques** parce qu’elle **pense que l’État la sauvera** en cas de problème.
- Une banque « **too big to fail** » est **trop importante pour que l’État laisse faire sa faillite**.`,
    explication: `**Le coût des crises pour les finances publiques** : Carmen Reinhart et Kenneth Rogoff montrent que les périodes de forte mobilité des capitaux produisent des **crises bancaires internationales**, presque toujours suivies d’une **explosion des dettes publiques**. En trois ans, la crise de 2008 a provoqué **13 millions de chômeurs** dans les pays de l’OCDE et une hausse moyenne de **80 % des déficits publics** (sauvetages, plans de relance, baisse des recettes fiscales).

**Deux dangers révélés par 2008** (Karine Berger, 2014) :
- le **risque systémique** : les banques sont si liées entre elles que la chute de l’une menace toutes les autres ;
- l’**aléa moral** : il est désormais implicite que l’État ne laissera pas les déposants perdre leur argent. Cette **garantie implicite** engage les contribuables dans le sauvetage d’activités parfois spéculatives et **pousse les banques à prendre plus de risques**, ce qui accroît la probabilité de faillite.

Dans les années 1930, aucune garantie de l’État n’était envisagée : l’aléa moral était peu discuté. Aujourd’hui, les banques « systémiques » pèsent lourd : **54 %** des actifs bancaires aux États-Unis en 2011 (**47 %** en 2016), **39 %** puis **37 %** dans la zone euro, et en Chine de **12 %** à **41 %**. La liste des 30 banques systémiques mondiales comprend notamment BNP Paribas, Crédit agricole, Société générale et BPCE.

**C’est pourquoi l’État a laissé tomber Lehman Brothers** en 2008 : après les sauvetages de Bear Stearns, de Fannie Mae et Freddie Mac, il voulait éviter de faire croire à un sauvetage garanti. Mais cette faillite a déclenché la contagion (voir [[panique-bancaire]]).`,
    mecanisme: `::flow
Une banque devient « too big to fail »
Elle sait que l’État ne pourra pas la laisser tomber (garantie implicite)
Elle prend plus de risques pour augmenter sa rentabilité : aléa moral
En cas de crise, l’État la sauve avec l’argent public
Les gains restent privés, les pertes sont payées par les contribuables`,
    exemple: `Une grande banque sait que sa faillite paralyserait les paiements du pays. Elle accorde des crédits très risqués mais très rémunérateurs : si tout va bien, ses actionnaires encaissent les profits ; si tout va mal, l’État devra intervenir. En 2008, c’est ce raisonnement que le Trésor américain a voulu casser en laissant Lehman Brothers faire faillite, au prix d’une panique mondiale.`,
    retenir: [
      'Risque systémique : la difficulté d’une banque menace tout le système (interdépendance).',
      'Aléa moral : la garantie implicite de l’État pousse les banques à prendre trop de risques.',
      'Too big to fail : banque trop grosse pour être abandonnée.',
      'Coût des crises : explosion des dettes publiques ; 2008 → + 80 % de déficits en moyenne, 13 millions de chômeurs (OCDE).',
      'Lehman Brothers : faillite acceptée pour limiter l’aléa moral, mais contagion mondiale.',
    ],
    piege: `L’aléa moral n’est **pas** une « faute morale » au sens courant : c’est un **changement de comportement** provoqué par une assurance (ici, la garantie implicite de l’État). Il fait partie des **asymétries d’information**, des défaillances de marché qui justifient la régulation.`,
    question: {
      q: 'En quoi consistent le risque systémique et l’aléa moral ? Quel est l’impact des crises financières sur les finances publiques ?',
      elements: [
        'Risque systémique : la défaillance d’une institution menace tout le système financier.',
        'Aléa moral : la garantie implicite de l’État incite les banques à prendre plus de risques.',
        'Too big to fail : les grandes banques systémiques bénéficient de cette garantie.',
        'Crises → sauvetages bancaires, plans de relance, baisse des recettes → explosion des dettes publiques (Reinhart et Rogoff ; + 80 % de déficits).',
        'Exemple : faillite de Lehman Brothers pour limiter l’aléa moral, avec un effet de contagion.',
      ],
      keywords: ['risque systémique|systémique', 'aléa moral', 'too big to fail', 'garantie implicite|garantie', 'État', 'prise de risque|risques', 'dette publique|déficits', 'contribuables', 'Lehman'],
    },
    sources: [DOSSIER, FICHE],
  },
  {
    id: 'regulation-bale',
    chapter: 'crises',
    title: 'La régulation prudentielle : Bâle et le ratio de solvabilité',
    summary: 'Obliger les banques à détenir assez de fonds propres pour absorber leurs pertes, et surveiller le système dans son ensemble.',
    definition: `La **régulation financière** a pour objectif d’**assurer la stabilité du système financier** : limiter les risques pris par les banques, protéger les déposants, prévenir les crises et en limiter les effets.

::formula
Ratio de solvabilité = fonds propres ÷ actifs pondérés par les risques`,
    explication: `**Deux niveaux de contrôle** :
- **microprudentiel** : contrôler **chaque banque individuellement** (exigences de fonds propres, ratios de solvabilité) ;
- **macroprudentiel** : limiter les risques qui touchent **l’ensemble du système bancaire** (supervision par les banques centrales, coussin contracyclique).

Les **fonds propres** (capital apporté par les actionnaires et bénéfices accumulés) appartiennent à la banque : ils servent à **absorber ses pertes**. Plus le ratio de solvabilité est élevé, plus la banque est solide.

**Les accords du Comité de Bâle** :
- **Bâle I** (1988) : premier ratio de solvabilité (ratio Cooke) ;
- **Bâle II** (2004) : règles enrichies face à la complexification des produits financiers ; ratio minimum de 8 % ;
- **Bâle III** (2010) : après la crise, minimum de fonds propres relevé et **coussin contracyclique**, un matelas que les banques alimentent en phase d’expansion et dans lequel elles puisent en récession.

**Les limites révélées par 2008** : les ratios ont été **contournés par la titrisation** et se sont révélés **insuffisants** pour limiter l’effet de levier et la prise de risques excessive. Le ratio des principales banques internationales est passé d’environ 7 % en 2011 à environ 12,5 % en 2018.

**Synthèse du dossier** : la régulation est motivée par le **coût des crises** (activité, **chômage**) et par l’**aléa moral** des banques « too big to fail ». Les crises s’expliquent en partie par des **asymétries d’information** ; les banques prennent des risques démesurés pour augmenter leur **profitabilité** pendant les **bulles spéculatives**, car elles anticipent d’être aidées en cas de **crise systémique**.`,
    mecanisme: `**Comprendre la dégradation d’un bilan bancaire** (document d, en millions d’euros) :

::table
Actif (emplois) | Montant | Passif (ressources) | Montant
Prêts à court terme à d’autres banques | 50 | Emprunts à court terme auprès d’autres banques | 120
Crédits accordés à la clientèle | 850 | Dépôts de la clientèle | 800
Immobilisations (titres, immobilier) | 100 | Fonds propres | 80
Total | 1 000 | Total | 1 000

Chaque perte à l’actif (crédit non remboursé, faillite d’une autre banque, baisse de la valeur de l’immobilier) est **absorbée par les fonds propres**. Quand ils tombent à zéro, la banque est en faillite.`,
    exemple: `**À partir de quel taux de non-remboursement la banque fait-elle faillite ?**

::formula
Pertes absorbables = fonds propres = 80 M€
Taux de non-remboursement critique = 80 ÷ 850 × 100 ≈ 9,4 % des crédits

**Comment respecter un ratio de 10,5 % (Bâle III) ?** Si l’on considère que tous les actifs sont risqués (1 000 M€), le ratio actuel est de 80 ÷ 1 000 = 8 % : il faudrait 105 M€ de fonds propres, soit **25 M€ de plus**. Si l’on ne retient que les crédits à la clientèle (850 M€), il en faudrait 89,25 M€, soit environ **9,25 M€ de plus**. Dans les deux cas, la banque peut **augmenter ses fonds propres** (augmentation de capital, mise en réserve des bénéfices au lieu de verser des dividendes) ou **réduire ses actifs risqués** (prêter moins, ou à des emprunteurs moins risqués).

Exemple du dossier : 0,4 M€ de capital pour 5 M€ d’actifs pondérés donne un ratio de **8 %**, le minimum exigé par Bâle II.`,
    retenir: [
      'Objectif : stabilité du système financier, protection des déposants, prévention des crises.',
      'Microprudentiel = chaque banque ; macroprudentiel = tout le système.',
      'Ratio de solvabilité = fonds propres ÷ actifs pondérés par les risques (8 % Bâle II ; 10,5 % Bâle III).',
      'Bâle I (1988), Bâle II (2004), Bâle III (2010) : plus de fonds propres et coussin contracyclique.',
      'Cas du bilan : faillite si plus de 9,4 % des crédits ne sont pas remboursés.',
    ],
    piege: `Les **fonds propres** ne sont **pas** les dépôts des clients : les dépôts sont une **dette** de la banque envers ses clients. Seuls les fonds propres absorbent les pertes. Et ne confonds pas micro (une banque) et macro (le système).`,
    question: {
      q: 'Quel est l’objectif de la régulation financière ? Distinguez contrôles microprudentiels et macroprudentiels.',
      elements: [
        'Objectif : stabilité du système financier, limiter la prise de risque, protéger les déposants.',
        'Microprudentiel : chaque banque, exigences de fonds propres, ratio de solvabilité.',
        'Macroprudentiel : ensemble du système, supervision par les banques centrales, coussin contracyclique.',
        'Accords de Bâle : I (1988), II (2004, 8 %), III (2010, fonds propres relevés).',
        'Limites : contournement par la titrisation, effet de levier, lobbying.',
      ],
      keywords: ['stabilité', 'microprudentiel|microprudentiels|micro', 'macroprudentiel|macroprudentiels|macro', 'fonds propres', 'ratio de solvabilité|solvabilité', 'Bâle|Bale', 'supervision|surveillance', 'banque centrale|banques centrales', 'risque|risques'],
    },
    sources: [DOSSIER, FICHE],
  },
  {
    id: 'union-bancaire',
    chapter: 'crises',
    title: 'L’Union bancaire européenne et les limites de la régulation',
    summary: 'MSU, MRU et FRU : surveiller les grandes banques et gérer leurs faillites à l’échelle européenne. Une régulation toujours inachevée.',
    definition: `L’**Union bancaire** européenne transfère au niveau européen la **surveillance** et la **gestion des faillites** des banques de la zone euro. Elle repose sur le **Mécanisme de surveillance unique** (MSU), le **Mécanisme de résolution unique** (MRU) et le **Fonds de résolution unique** (FRU).`,
    explication: `**Le contexte** : en novembre 2008, quelques semaines après la faillite de Lehman Brothers, le **G20 de Washington** lance une vague de régulations. La crise de 2008 puis celle des **dettes souveraines** (2011-2012, crise grecque) montrent que les risques d’une banque ne s’arrêtent pas aux frontières et que la fragmentation du paysage bancaire européen a aggravé la crise.

- **Directive CRD 4** : elle transpose **Bâle III** en droit européen (ratios de solvabilité, fonds propres redéfinis en quantité et en qualité).
- **MSU** (décidé au sommet européen de juin 2012, en place fin 2014) : la **BCE supervise les plus grandes banques** de la zone euro, avec les autorités nationales ; les plus petites restent contrôlées par les autorités nationales. Objectifs : **solidité** du secteur bancaire, **intégration et stabilité** financières, **cohérence** de la supervision. Il vise aussi à limiter l’**aléa moral** des grandes banques.
- **MRU** : si une banque rencontre de graves difficultés, la BCE, la Commission européenne et les autorités nationales organisent sa **résolution** (son sauvetage ou sa liquidation ordonnée) en **limitant le coût pour les contribuables** et l’économie réelle.
- **FRU** : un fonds doté à terme de **55 milliards d’euros**, soit **1 % des dépôts assurés** de l’UE, **financé par les banques**, pour financer la résolution des banques en crise.

**Une régulation toujours inachevée** (Bénassy-Quéré) :
- la **finance parallèle** (hors banques) reste largement non réglementée ;
- le secteur financier exerce un **lobbying** puissant et conserve des liens étroits avec les responsables politiques ;
- la coopération internationale s’affaiblit ;
- certaines **innovations financières** sont conçues pour **contourner** la réglementation.

**Les cycles de la régulation** : l’histoire oscille entre **laisser-faire** et **régulation intrusive**. Après une crise, la colère populaire crée une forte demande de régulation ; puis le lobbying du secteur financier pousse à l’assouplir… jusqu’à la crise suivante.`,
    mecanisme: `::flow
Surveiller : le MSU (BCE) contrôle les grandes banques pour prévenir les prises de risque excessives
Si une banque est en grande difficulté malgré tout : le MRU organise sa résolution
Le FRU, financé par les banques, paie la résolution à la place des contribuables
Objectif : prévenir les crises et en limiter le coût public`,
    exemple: `Une grande banque européenne subit de lourdes pertes. Sous le MSU, la BCE avait déjà repéré ses risques et exigé plus de fonds propres. Si cela ne suffit pas, le MRU organise sa résolution : les actionnaires et certains créanciers supportent les pertes, le FRU complète si nécessaire, et l’argent public n’est mobilisé qu’en dernier recours. Une petite banque régionale non systémique, elle, relève des autorités nationales.`,
    retenir: [
      'Union bancaire (après la crise grecque) : MSU + MRU (+ FRU).',
      'MSU : la BCE supervise les grandes banques de la zone euro depuis fin 2014.',
      'MRU : résolution des faillites bancaires en limitant le coût pour les contribuables.',
      'FRU : 55 Md€ à terme, 1 % des dépôts assurés, financé par les banques.',
      'Limites : finance parallèle, lobbying, innovations qui contournent les règles ; cycles de régulation.',
    ],
    piege: `Le **MSU** surveille (prévention), le **MRU** gère les faillites (résolution) : ne les inverse pas. Et le FRU est financé **par les banques**, pas par les États.`,
    question: {
      q: 'Comment l’Union bancaire contribue-t-elle à la stabilité du système financier ? Pourquoi parle-t-on de « cycles » de la réglementation ?',
      elements: [
        'Contexte : crise de 2008 et crise des dettes souveraines ; G20 de 2008 ; CRD 4 transpose Bâle III.',
        'MSU : la BCE supervise les grandes banques → solidité, cohérence, limitation de l’aléa moral.',
        'MRU et FRU (55 Md€, financé par les banques) : résolution des faillites sans faire payer les contribuables.',
        'Limites : finance parallèle, lobbying, innovations de contournement.',
        'Cycles : alternance entre demande de régulation après les crises et pression du lobbying pour déréguler.',
      ],
      keywords: ['union bancaire', 'MSU|surveillance unique', 'MRU|résolution unique', 'FRU|fonds de résolution', 'BCE', 'aléa moral', 'contribuables', 'lobbying', 'cycles|balancier', 'finance parallèle'],
    },
    sources: [DOSSIER, FICHE],
  },
];
