import type { Fiche } from '../types';

const COURS = 'Cours — Histoire de la pensée économique (notes)';
const NOTES = 'Notes de cours (Finance.pdf)';
const FICHE = 'Fiche de révision (Word)';

export const fichesHistoire: Fiche[] = [
  {
    id: 'mercantilistes',
    chapter: 'histoire',
    title: 'Les mercantilistes',
    summary: 'Un pays s’enrichit en accumulant de l’or : exporter le plus possible, importer le moins possible.',
    author: {
      name: 'Les mercantilistes (dont Jean Bodin)',
      period: 'XVIe – XVIIe siècle',
      courant: 'Précurseurs de la pensée économique',
      idee: 'La richesse et la puissance d’une nation reposent sur l’accumulation de métaux précieux, obtenue par un commerce extérieur excédentaire que l’État organise.',
      concepts: ['Métaux précieux', 'Excédent commercial', 'Protectionnisme', 'Interventionnisme', 'Manufactures'],
    },
    definition: `Le **mercantilisme** regroupe les précurseurs de la pensée économique (XVIe-XVIIe siècle). Pour eux, un pays s’enrichit en **accumulant des métaux précieux** (or, argent) et en **exportant plus qu’il n’importe**.`,
    explication: `Selon le cours, la richesse d’une nation est de trois ordres :
- **les hommes** : une population nombreuse fournit des travailleurs et des soldats ;
- **les métaux précieux** : l’or et l’argent accumulés dans les caisses de l’État ;
- **l’intervention de l’État** en faveur du commerce avec le « reste du monde » (protectionnisme et interventionnisme).

La règle de conduite est simple : **exporter au maximum et importer au minimum**. Chaque vente à l’étranger fait entrer de l’or ; chaque achat en fait sortir.

**Jean Bodin** (1530) ajoute une idée monétaire : l’augmentation de la quantité de monnaie en circulation peut entraîner une **hausse des prix**.

::note complement
Le commerce international est alors pensé comme un jeu à somme nulle : ce qu’un pays gagne, un autre le perd. C’est précisément ce que contestera Ricardo avec le « jeu à somme positive ». Bodin écrit dans le contexte de l’afflux d’or et d’argent venus d’Amérique au XVIe siècle.`,
    mecanisme: `::flow
Barrières douanières : moins d’importations
Soutien de l’État aux manufactures : plus d’exportations
Excédent commercial : il entre plus d’or qu’il n’en sort
Accumulation d’or dans les caisses de l’État`,
    exemple: `Un royaume taxe fortement les tissus étrangers (les importations reculent) et subventionne ses propres ateliers textiles pour qu’ils vendent à l’étranger (les exportations progressent). La différence est payée en or : le trésor royal grossit.

::note complement
Exemple historique : en France, sous Louis XIV, Colbert crée des manufactures royales et protège le marché national par des droits de douane. On parle de « colbertisme ».`,
    retenir: [
      'Richesse = hommes + métaux précieux + action de l’État en faveur du commerce extérieur.',
      'Objectif : exporter au maximum, importer au minimum (excédent commercial).',
      'Moyens : barrières douanières et soutien aux manufactures, donc un État protectionniste et interventionniste.',
      'Jean Bodin : plus de monnaie en circulation peut faire monter les prix.',
    ],
    piege: `Ne confonds pas mercantilistes et physiocrates. Les deux sont des précurseurs, mais tout les oppose : pour les mercantilistes, la richesse vient de l’or et l’État intervient ; pour les physiocrates, elle vient de la terre et l’État doit « laisser faire ».`,
    question: {
      q: 'Selon les mercantilistes, d’où vient la richesse d’une nation et quel rôle l’État doit-il jouer ?',
      elements: [
        'Courant des XVIe-XVIIe siècles, précurseur de la pensée économique.',
        'Richesse = accumulation de métaux précieux (or, argent), appuyée sur une population nombreuse.',
        'Règle : exporter au maximum, importer au minimum pour dégager un excédent commercial.',
        'État interventionniste : barrières douanières (moins d’importations) et soutien aux manufactures (plus d’exportations).',
        'Jean Bodin : une hausse de la quantité de monnaie peut provoquer une hausse des prix.',
      ],
      keywords: ['métaux précieux|or', 'exporter|exportation', 'importer|importation', 'protectionnisme|barrières douanières|droits de douane', 'État|interventionnisme', 'manufactures', 'Bodin'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'physiocrates',
    chapter: 'histoire',
    title: 'Les physiocrates et François Quesnay',
    summary: 'La terre est la seule source de richesse ; l’État doit « laisser faire, laisser passer ».',
    author: {
      name: 'François Quesnay et les physiocrates',
      period: 'XVIIIe siècle (Quesnay : 1694-1774)',
      courant: 'Physiocratie — précurseurs',
      idee: 'Seule l’agriculture crée un surplus de richesse ; l’économie suit un ordre naturel que l’État ne doit pas perturber.',
      concepts: ['Agriculture source de richesse', 'Laissez faire, laissez passer', 'Ordre naturel', 'Tableau économique', 'Trois classes'],
    },
    definition: `Les **physiocrates** (XVIIIe siècle) pensent que **la terre et l’agriculture sont les uniques sources de richesse**. Ils défendent un marché libre qui respecte l’**ordre naturel** : « **laissez faire, laissez passer** ».`,
    explication: `**François Quesnay** (1694-1774), médecin de formation, est l’auteur phare du courant. Dans le **Tableau économique**, il représente la circulation des biens et des flux monétaires entre **trois classes**, sous forme de **circuit économique** :
- la **classe productive** (les agriculteurs) : elle seule génère un **surplus** ;
- la **classe des propriétaires** (le souverain, les seigneurs) : elle reçoit ce surplus ;
- la **classe stérile** (artisans, commerçants) : elle transforme ou échange des biens, mais ne crée pas de surplus.

Pour l’État, la conséquence est claire : il ne doit pas entraver la production et les échanges. C’est l’opposé du mercantilisme.

::note complement
Le Tableau économique date de 1758. Le surplus agricole est appelé « produit net ». Les physiocrates sont les premiers à représenter l’économie comme un circuit, idée reprise plus tard par la comptabilité nationale.`,
    mecanisme: `::flow
La classe productive (agriculteurs) génère le surplus
Le surplus circule chez les propriétaires (souverain, seigneurs)
Les dépenses des propriétaires alimentent la classe stérile (artisans, commerçants)
Les revenus reviennent vers l’agriculture : le circuit recommence`,
    exemple: `Un agriculteur récolte plus de blé qu’il n’en faut pour se nourrir et ressemer : ce surplus sert à payer le fermage au seigneur. Le seigneur dépense cet argent chez le menuisier et le marchand de drap, qui achètent à leur tour de la nourriture aux agriculteurs. La richesse nouvelle est née dans le champ ; elle a seulement circulé ensuite.`,
    retenir: [
      'Richesse = la terre et l’agriculture, seules capables de produire un surplus.',
      'Auteur phare : François Quesnay et son Tableau économique (premier circuit économique).',
      'Trois classes : productive (agriculteurs), propriétaires (souverain, seigneurs), stérile (artisans, commerçants).',
      'Rôle de l’État : « laissez faire, laissez passer », respect de l’ordre naturel.',
    ],
    piege: `« Classe stérile » ne veut pas dire « classe inutile » : artisans et commerçants transforment et échangent des biens, mais, selon les physiocrates, ils ne créent pas de surplus. Autre confusion fréquente : les physiocrates sont libéraux comme Adam Smith, mais pour eux la richesse vient de la terre, pas du travail en général.`,
    question: {
      q: 'Présentez la pensée des physiocrates et le Tableau économique de Quesnay.',
      elements: [
        'Courant du XVIIIe siècle ; auteur phare : François Quesnay (1694-1774).',
        'La terre et l’agriculture sont les uniques sources de richesse (surplus).',
        'Tableau économique : circulation des biens et de la monnaie entre trois classes, sous forme de circuit.',
        'Classe productive → propriétaires → classe stérile : le surplus agricole circule dans l’économie.',
        'Rôle de l’État : « laissez faire, laissez passer », marché libre et ordre naturel.',
      ],
      keywords: ['Quesnay', 'agriculture|terre', 'surplus', 'Tableau économique', 'classe productive', 'classe stérile', 'propriétaires', 'laissez faire', 'circuit'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'smith',
    chapter: 'histoire',
    title: 'Adam Smith et l’école classique',
    summary: 'La main invisible : en poursuivant son intérêt personnel, chacun contribue sans le vouloir à l’intérêt général.',
    author: {
      name: 'Adam Smith',
      period: '1723-1790',
      courant: 'École classique (père fondateur)',
      idee: 'Le marché s’autorégule : la recherche des intérêts individuels conduit, grâce à la concurrence et aux prix, à l’intérêt général.',
      concepts: ['Main invisible', 'Division du travail', 'Valeur-travail', 'Autorégulation du marché'],
    },
    definition: `Adam Smith est le **père fondateur de l’économie** et de l’**école classique**. Sa **main invisible** désigne le mécanisme par lequel **la recherche des intérêts individuels conduit, sans que personne ne le veuille, à l’intérêt général** grâce au marché.`,
    explication: `Trois concepts clés :
- **La main invisible** : les intérêts individuels contribuent au bon fonctionnement du marché. Le marché **s’autorégule** grâce à l’offre et à la demande.
- **La division du travail** : chaque personne se spécialise dans une tâche précise. La spécialisation fait gagner du temps et **accroît la productivité de manière spectaculaire** (exemple de la manufacture d’épingles).
- **La valeur-travail** : la valeur d’un bien dépend du **travail nécessaire à sa production**. La richesse d’une nation provient du **travail annuel** de ses habitants, et non de l’or stocké : c’est une rupture avec les mercantilistes.

Le rôle de l’État est donc limité : le marché coordonne mieux que lui les décisions individuelles.

::note complement
Ouvrage de référence : Recherches sur la nature et les causes de la richesse des nations (1776). Smith n’exclut pas totalement l’État : il lui confie les fonctions régaliennes (justice, police, défense) et certains travaux publics utiles à tous. On parle d’« État gendarme ».`,
    mecanisme: `::flow
Chaque individu recherche son profit personnel
La concurrence pousse à produire ce que les autres demandent, au meilleur prix
Les prix se régulent sur le marché (offre et demande)
Les besoins collectifs sont satisfaits : l’intérêt général est atteint`,
    exemple: `Le boulanger ne se lève pas à 4 heures par générosité, mais pour gagner sa vie. Pourtant, en cherchant son intérêt, il fournit du pain frais au quartier. S’il vend trop cher, la concurrence du boulanger voisin le ramène à un prix raisonnable : le marché a « réglé » le problème sans intervention extérieure.

**Division du travail** : dans une manufacture d’épingles, l’un étire le fil, un autre le coupe, un troisième fait la pointe… À plusieurs spécialisés, on produit infiniment plus d’épingles que si chacun les fabriquait seul de A à Z.

::note complement
Smith estime qu’une dizaine d’ouvriers spécialisés produisent environ 48 000 épingles par jour, alors qu’un ouvrier seul en ferait à peine 20.`,
    retenir: [
      'Père fondateur de l’économie et de l’école classique (1723-1790).',
      'Main invisible : intérêts individuels + concurrence + prix = intérêt général. Le marché s’autorégule.',
      'Division du travail : la spécialisation augmente fortement la productivité (manufacture d’épingles).',
      'Valeur-travail : la valeur d’un bien dépend du travail nécessaire pour le produire ; la richesse vient du travail, pas de l’or.',
    ],
    piege: `La main invisible ne signifie pas « aucun État » : Smith confie à l’État les fonctions régaliennes. Ne confonds pas non plus la **valeur-travail** (classiques : la valeur vient du travail) et la **valeur-utilité** (néoclassiques : la valeur vient de la satisfaction de la dernière unité consommée).`,
    question: {
      q: 'Expliquez la notion de main invisible chez Adam Smith et présentez ses autres concepts clés.',
      elements: [
        'Adam Smith (1723-1790), père fondateur de l’école classique.',
        'Main invisible : chacun recherche son intérêt personnel → concurrence et prix → satisfaction des besoins collectifs.',
        'Le marché s’autorégule par l’offre et la demande ; rôle de l’État limité.',
        'Division du travail : spécialisation des tâches → hausse de la productivité (manufacture d’épingles).',
        'Valeur-travail : la richesse provient du travail de la nation et non de l’or stocké (rupture avec le mercantilisme).',
      ],
      keywords: ['main invisible', 'intérêt personnel|intérêt individuel', 'intérêt général', 'concurrence', 'autorégul', 'division du travail', 'productivité', 'valeur-travail|valeur travail'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'ricardo',
    chapter: 'histoire',
    title: 'David Ricardo et le libre-échange',
    summary: 'Avantages comparatifs : chaque pays gagne à se spécialiser là où il est relativement le plus efficace.',
    author: {
      name: 'David Ricardo',
      period: '1772-1823',
      courant: 'École classique (théoricien du libre-échange)',
      idee: 'Le commerce international enrichit tous les pays participants s’ils se spécialisent selon leurs avantages comparatifs.',
      concepts: ['Avantage comparatif', 'Libre-échange', 'Spécialisation', 'Jeu à somme positive', 'Rendements décroissants', 'État stationnaire'],
    },
    definition: `Selon la théorie des **avantages comparatifs**, chaque pays a intérêt à **se spécialiser là où il est le plus efficace, ou le moins mauvais, par rapport aux autres**, puis à échanger librement.`,
    explication: `Ricardo prolonge Smith et devient le **théoricien du libre-échange** :
- **Avantage comparatif** : même un pays moins efficace partout gagne à se spécialiser dans la production où son retard est le plus faible.
- **Jeu à somme positive** : le commerce mondial **enrichit tous les participants** grâce à la spécialisation. C’est l’inverse de la vision mercantiliste.
- **Loi des rendements décroissants** : la productivité des terres agricoles baisse avec le temps (on met en culture des terres de moins en moins fertiles). La croissance finit par s’arrêter : c’est l’**état stationnaire**.

Ricardo reprend aussi la **valeur-travail** de Smith.

::note complement
Ouvrage de référence : Des principes de l’économie politique et de l’impôt (1817). Les rendements décroissants font monter le coût de la nourriture et la rente des propriétaires, ce qui réduit les profits et freine l’accumulation du capital. Ricardo milite pour l’ouverture du commerce des céréales en Angleterre.`,
    mecanisme: `::flow
Chaque pays se spécialise dans la production où il a un avantage comparatif
Ouverture totale des frontières et libre-échange
Chaque pays échange ses surplus contre les produits des autres
Hausse de la production mondiale globale : tous les pays y gagnent`,
    exemple: `Exemple du cours : l’**Angleterre** se spécialise dans le **drap**, le **Portugal** dans le **vin**. Les deux pays ouvrent leurs frontières et échangent : la production mondiale augmente.

::note complement
Chiffres de Ricardo (heures de travail par an pour produire une unité) : drap — Angleterre 100, Portugal 90 ; vin — Angleterre 120, Portugal 80. Le Portugal est meilleur dans les deux productions (avantage absolu), mais son avance est plus forte dans le vin (80 contre 120). Avec les mêmes 390 travailleurs, la spécialisation donne 2,2 unités de drap (220 ÷ 100) et 2,125 unités de vin (170 ÷ 80), au lieu de 2 et 2.`,
    retenir: [
      'Théoricien du libre-échange (1772-1823), école classique.',
      'Avantage comparatif : se spécialiser là où l’on est le plus efficace ou le moins mauvais.',
      'Jeu à somme positive : l’échange international enrichit tous les participants.',
      'Rendements décroissants des terres → état stationnaire à long terme.',
      'Exemple : Angleterre (drap) et Portugal (vin).',
    ],
    piege: `**Avantage comparatif ≠ avantage absolu.** Un pays n’a pas besoin d’être le meilleur pour gagner à l’échange : il suffit de se spécialiser là où son désavantage est le plus faible. Autre piège : l’**état stationnaire** de Ricardo vient des rendements décroissants de la terre, pas d’une crise financière.`,
    question: {
      q: 'Expliquez la théorie des avantages comparatifs de David Ricardo. Pourquoi le commerce international est-il un jeu à somme positive ?',
      elements: [
        'David Ricardo (1772-1823), économiste classique, théoricien du libre-échange.',
        'Chaque pays se spécialise là où il est le plus efficace ou le moins mauvais relativement aux autres.',
        'Exemple : Angleterre (drap) / Portugal (vin) → ouverture des frontières → hausse de la production mondiale.',
        'Jeu à somme positive : tous les participants gagnent, contrairement à la vision mercantiliste.',
        'Limite de long terme : rendements décroissants des terres → état stationnaire.',
      ],
      keywords: ['avantage comparatif|avantages comparatifs', 'spécialis', 'libre-échange|libre échange', 'somme positive', 'drap', 'vin', 'Portugal', 'rendements décroissants', 'état stationnaire'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'marx',
    chapter: 'histoire',
    title: 'Karl Marx et la critique du capitalisme',
    summary: 'Le profit capitaliste provient de la plus-value, c’est-à-dire du travail non payé de l’ouvrier.',
    author: {
      name: 'Karl Marx',
      period: '1818-1883',
      courant: 'Pensée marxiste (critique radicale du capitalisme)',
      idee: 'Le capitalisme repose sur l’exploitation des prolétaires par la bourgeoisie ; ses contradictions le conduisent à des crises.',
      concepts: ['Lutte des classes', 'Bourgeoisie et prolétariat', 'Plus-value', 'Exploitation', 'Baisse tendancielle du taux de profit'],
    },
    definition: `Pour Marx, la **plus-value** est la **différence entre la valeur créée par l’ouvrier et le salaire qui lui est versé**. Elle est accaparée par le capitaliste : c’est la **source du profit** et la marque de l’**exploitation** du travail.`,
    explication: `Marx propose une **critique radicale du capitalisme** :
- **Lutte des classes** : l’histoire est une confrontation entre la **bourgeoisie** (les capitalistes, propriétaires des moyens de production) et le **prolétariat** (les ouvriers, qui ne possèdent que leur force de travail).
- **Plus-value** : l’ouvrier produit plus de valeur qu’il n’en reçoit sous forme de salaire (un « salaire de subsistance »). L’écart est capté par le capitaliste.
- **Baisse tendancielle du taux de profit** : la mécanisation remplace les travailleurs par des machines. Or, selon Marx, **seule la force de travail humaine crée de la valeur**. À long terme, les profits baissent, ce qui provoque des crises.

Marx s’appuie sur la **valeur-travail** des classiques (Smith, Ricardo), mais il en tire une conclusion opposée : le travail crée la valeur, donc le profit vient d’un travail non payé.

::note complement
Ouvrages : Manifeste du parti communiste (1848, avec Engels) et Le Capital (1867). Marx annonce la fin du capitalisme sous l’effet de ses propres contradictions.`,
    mecanisme: `::flow
L’ouvrier produit une valeur de 100 € en une journée
Le capitaliste ne lui verse que 30 € (salaire de subsistance)
Les 70 € restants sont accaparés : c’est la plus-value
La plus-value est la source du profit : c’est l’exploitation`,
    exemple: `Une ouvrière assemble chaque jour des produits vendus 100 €. Son salaire journalier est de 30 €. Pour Marx, les 70 € d’écart ne rémunèrent aucun travail du propriétaire de l’usine : ils constituent la plus-value. Si l’usine installe des robots pour produire plus vite, la part du travail humain diminue… et, selon Marx, le taux de profit finira par baisser.`,
    retenir: [
      'Critique radicale du capitalisme (1818-1883).',
      'Lutte des classes : bourgeoisie (capitalistes) contre prolétariat (ouvriers).',
      'Plus-value = valeur créée par l’ouvrier − salaire versé → source du profit, preuve de l’exploitation.',
      'Baisse tendancielle du taux de profit : la mécanisation réduit la part du travail, seul créateur de valeur.',
    ],
    piege: `La **plus-value marxiste** n’a rien à voir avec la **plus-value boursière ou immobilière** (le gain réalisé en revendant un bien plus cher qu’on l’a acheté). Dans une copie, précise toujours « plus-value au sens de Marx ».`,
    question: {
      q: 'En quoi la pensée de Karl Marx constitue-t-elle une critique radicale du capitalisme ?',
      elements: [
        'Karl Marx (1818-1883), courant marxiste.',
        'Lutte des classes : bourgeoisie propriétaire des moyens de production contre prolétariat.',
        'Plus-value = différence entre la valeur créée par l’ouvrier et son salaire ; source du profit → exploitation (exemple 100 € / 30 € / 70 €).',
        'Baisse tendancielle du taux de profit : la mécanisation détruit les profits à long terme car seul le travail crée de la valeur.',
        'Conséquence : le capitalisme est instable et traversé par des crises.',
      ],
      keywords: ['lutte des classes', 'bourgeoisie', 'prolétariat', 'plus-value|plus value', 'exploitation', 'salaire', 'profit', 'baisse tendancielle|taux de profit', 'mécanisation'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'neoclassiques',
    chapter: 'histoire',
    title: 'L’école néoclassique',
    summary: 'Des individus rationnels qui calculent à la marge ; des prix flexibles qui conduisent à l’équilibre.',
    author: {
      name: 'L’école néoclassique',
      period: 'Fin du XIXe siècle (révolution marginaliste)',
      courant: 'Néoclassique (microéconomie, rationalité)',
      idee: 'Des agents rationnels maximisent leur satisfaction ; la flexibilité des prix conduit tous les marchés à un équilibre optimal.',
      concepts: ['Homo economicus', 'Utilité marginale', 'Équilibre général', 'Offre et demande', 'Calcul à la marge'],
    },
    definition: `L’école **néoclassique** naît de la **révolution marginaliste** (fin du XIXe siècle). Elle repose sur l’**homo economicus** : un individu **parfaitement rationnel**, qui cherche à **maximiser sa satisfaction (utilité)**.`,
    explication: `Trois concepts clés :
- **Homo economicus** : l’individu est rationnel, égoïste et maximise son utilité.
- **Utilité marginale** : la valeur d’un bien dépend de la **satisfaction apportée par la dernière unité consommée**. On ne raisonne plus sur le travail incorporé (classiques) mais sur l’utilité.
- **Équilibre général** : la rencontre de l’**offre** et de la **demande** fixe, sur tous les marchés, des **prix d’équilibre optimaux**.

La logique : chacun fait un **calcul à la marge** (coût et bénéfice du dernier choix). Si les prix sont **totalement flexibles**, tous les marchés s’équilibrent : **plein emploi et pas de gaspillage**.

::note complement
Auteurs souvent cités : Carl Menger, William Stanley Jevons et Léon Walras (années 1870). Walras formalise l’équilibre général. L’utilité marginale est décroissante : le premier verre d’eau quand on a soif apporte beaucoup de satisfaction, le cinquième beaucoup moins.`,
    mecanisme: `::flow
Chaque agent fait un calcul à la marge (coût et bénéfice du dernier choix)
Les prix s’ajustent librement à l’offre et à la demande
Tous les marchés atteignent leur prix d’équilibre
Équilibre parfait : plein emploi et absence de gaspillage`,
    exemple: `Un étudiant hésite à acheter un troisième café dans la journée. Le premier lui apportait beaucoup de satisfaction, le troisième beaucoup moins : il ne l’achète que si cette satisfaction supplémentaire vaut au moins le prix payé. C’est un calcul à la marge.

**Paradoxe de l’eau et du diamant** : l’eau est vitale mais bon marché, le diamant inutile mais cher. Pour les néoclassiques, l’eau est abondante (la dernière unité apporte peu de satisfaction) alors que le diamant est rare.`,
    retenir: [
      'Fin du XIXe siècle : révolution marginaliste.',
      'Homo economicus : rationnel, égoïste, maximise son utilité.',
      'Utilité marginale : la valeur dépend de la satisfaction de la dernière unité consommée.',
      'Équilibre général : offre et demande fixent des prix d’équilibre sur tous les marchés.',
      'Prix flexibles → plein emploi et pas de gaspillage : l’État n’a pas à intervenir.',
    ],
    piege: `Ne confonds pas **utilité marginale** (satisfaction de la dernière unité) et **utilité totale** (satisfaction de l’ensemble des unités). Et pour les néoclassiques, le chômage ne peut pas durer si les salaires sont flexibles : c’est justement ce que Keynes contestera avec l’**équilibre de sous-emploi**.

::note complement
Tes notes mentionnent l’**effet Giffen** et l’**effet Veblen**, deux exceptions à la loi de la demande (normalement, la demande baisse quand le prix monte). Effet Giffen : pour un bien de base consommé par des ménages très pauvres, une hausse du prix peut augmenter la demande, car ils n’ont plus les moyens d’acheter des biens plus chers. Effet Veblen : pour un bien de luxe, un prix élevé attire les acheteurs, car il signale un statut social (consommation ostentatoire).`,
    question: {
      q: 'Présentez les principaux concepts de l’école néoclassique.',
      elements: [
        'Courant né de la révolution marginaliste à la fin du XIXe siècle (microéconomie).',
        'Homo economicus : individu rationnel et égoïste qui maximise son utilité.',
        'Utilité marginale : la valeur dépend de la satisfaction apportée par la dernière unité consommée.',
        'Calcul à la marge et flexibilité totale des prix.',
        'Équilibre général : l’offre et la demande fixent des prix d’équilibre optimaux → plein emploi, pas de gaspillage.',
      ],
      keywords: ['homo economicus', 'rationnel|rationalité', 'utilité marginale', 'satisfaction|utilité', 'marge|marginal', 'équilibre général', 'offre', 'demande', 'prix flexibles|flexibilité'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'hayek',
    chapter: 'histoire',
    title: 'Friedrich Hayek et l’école autrichienne',
    summary: 'Le marché est un ordre spontané ; les prix transmettent une information qu’aucun planificateur ne peut rassembler.',
    author: {
      name: 'Friedrich Hayek',
      period: '1899-1992',
      courant: 'École autrichienne (libéralisme anti-interventionniste)',
      idee: 'Le marché s’auto-organise mieux que n’importe quel planificateur ; l’intervention de l’État fausse les prix et menace les libertés.',
      concepts: ['Ordre spontané', 'Prix comme signaux', 'Critique de la planification', 'Effet pervers de l’intervention', 'La route de la servitude'],
    },
    definition: `Pour Hayek, le marché est un **ordre spontané** : il **s’auto-organise mieux que n’importe quel planificateur humain**, parce que les **prix** rassemblent et transmettent des informations dispersées.`,
    explication: `Hayek appartient à l’**école autrichienne**, un **courant libéral hétérodoxe** et **radicalement anti-interventionniste** :
- **Le marché comme ordre spontané** : personne ne l’a conçu, et pourtant il coordonne des millions de décisions.
- **Les prix comme signaux** : un prix résume des millions d’informations dispersées (rareté, goûts, coûts). L’État ne peut pas reproduire ce calcul.
- **Critique du socialisme** : l’intervention publique fausse les signaux et **détruit les libertés individuelles** (La route de la servitude).

Hayek s’oppose donc frontalement à la planification et, plus largement, aux politiques interventionnistes.

::note complement
La route de la servitude paraît en 1944. Dans les années 1930, Hayek débat avec Keynes : il voit dans la crise la conséquence de mauvais investissements provoqués par un crédit trop abondant, et refuse la relance par l’État.`,
    mecanisme: `::flow
L’État fixe arbitrairement un prix ou injecte de la monnaie
Les signaux du marché sont faussés : les prix ne reflètent plus la rareté réelle
Les entreprises font de mauvais investissements
Crise économique et perte de la liberté de choix`,
    exemple: `Si l’État bloque le prix du pain bien en dessous de son prix de marché, les boulangers ont moins intérêt à produire et les clients achètent davantage : des pénuries et des files d’attente apparaissent. Le prix ne joue plus son rôle de signal. De même, une création monétaire excessive fait croire aux entreprises que l’épargne est abondante : elles lancent des projets qui ne seront pas rentables.`,
    retenir: [
      'Friedrich Hayek (1899-1992), école autrichienne : libéral anti-interventionniste radical.',
      'Le marché est un ordre spontané qui s’auto-organise.',
      'Les prix sont des signaux : ils transmettent des informations dispersées que l’État ne peut pas reproduire.',
      'L’intervention publique fausse les signaux → mauvais investissements, crise et perte des libertés (La route de la servitude).',
    ],
    piege: `Hayek n’est **pas un auteur classique** au sens strict : il appartient à l’école autrichienne (XXe siècle). Et sa critique ne vise pas seulement le communisme : elle porte sur toute intervention qui fausse les prix, y compris les politiques de relance.`,
    question: {
      q: 'Pourquoi Friedrich Hayek s’oppose-t-il à l’intervention de l’État dans l’économie ?',
      elements: [
        'Hayek (1899-1992), école autrichienne, libéral anti-interventionniste.',
        'Le marché est un ordre spontané qui s’auto-organise mieux qu’un planificateur.',
        'Les prix sont des signaux qui transmettent des millions d’informations dispersées.',
        'L’intervention (prix fixés, injection de monnaie) fausse les signaux → mauvais investissements → crise.',
        'Critique du socialisme : l’intervention détruit les libertés individuelles (La route de la servitude).',
      ],
      keywords: ['Hayek', 'ordre spontané', 'signaux|signal', 'prix', 'information', 'planification|planificateur', 'intervention', 'libertés|liberté', 'servitude'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'keynes',
    chapter: 'histoire',
    title: 'John Maynard Keynes : l’État au secours du marché',
    summary: 'La demande effective commande la production et l’emploi ; en crise, l’État doit relancer l’activité.',
    author: {
      name: 'John Maynard Keynes',
      period: '1883-1946',
      courant: 'Pensée keynésienne',
      idee: 'Le marché peut rester bloqué dans un chômage de masse ; l’État doit soutenir la demande pour relancer la production et l’emploi.',
      concepts: ['Demande effective', 'Équilibre de sous-emploi', 'Politique de relance', 'Multiplicateur keynésien', 'Déficit budgétaire volontaire'],
    },
    definition: `Pour Keynes, la **demande effective** — la demande que les entreprises **anticipent** (consommation et investissement) — détermine le niveau de la **production** et donc de l’**emploi**. Si elle est trop faible, l’économie peut rester durablement en **sous-emploi**.`,
    explication: `Trois concepts clés :
- **Demande effective** : la production et l’emploi dépendent des prévisions de consommation et d’investissement des agents.
- **Équilibre de sous-emploi** : le marché peut se bloquer durablement dans une crise avec un **chômage de masse**, **sans s’auto-corriger**. C’est une rupture avec les classiques et les néoclassiques.
- **Politique de relance** : l’État doit **injecter de l’argent** (grands travaux, aides) pour relancer la machine, quitte à accepter un **déficit budgétaire volontaire**.

Keynes écrit sa **Théorie générale de l’emploi, de l’intérêt et de la monnaie** (1936) après la crise de 1929 : il en tire la leçon que l’État doit soutenir la demande. Il analyse aussi la spéculation comme « l’activité qui consiste à prévoir la psychologie du marché » (voir [[mimetisme|le concours de beauté]]).`,
    mecanisme: `::flow
L’État dépense et investit (déficit budgétaire volontaire)
Hausse des revenus des ménages et des entreprises
Hausse de la consommation des ménages
Les entreprises produisent plus et embauchent : retour de la croissance

::note complement
Le **multiplicateur** mesure l’effet final d’une dépense publique sur le revenu national : k = 1 ÷ (1 − c), où c est la part de chaque euro supplémentaire consacrée à la consommation (propension marginale à consommer). Avec c = 0,8, k = 5 : 10 milliards d’euros de dépenses publiques peuvent, en théorie, augmenter le revenu de 50 milliards, car chaque euro dépensé devient le revenu de quelqu’un qui en dépense à son tour 80 %. L’effet est réduit si une partie du revenu est épargnée, importée ou prélevée en impôts.`,
    exemple: `Pendant la Grande Dépression, le **New Deal** de Roosevelt lance de grands travaux pour relancer l’activité (voir [[crise-1929]]). En 2008, les **plans de relance** (plus de 800 milliards de dollars aux États-Unis, 200 milliards d’euros en Europe) s’inscrivent dans la même logique keynésienne (voir [[relance-budgetaire]]).`,
    retenir: [
      'John Maynard Keynes (1883-1946), Théorie générale (1936), écrite après la crise de 1929.',
      'Demande effective : la production et l’emploi dépendent de la demande anticipée.',
      'Équilibre de sous-emploi : le marché peut rester bloqué avec un chômage de masse.',
      'Politique de relance : dépenses publiques, grands travaux, aides, même au prix d’un déficit.',
      'Multiplicateur : une dépense publique augmente les revenus, donc la consommation, donc la production.',
    ],
    piege: `Keynes n’est **pas hostile au marché** : il veut le sauver en corrigeant ses défaillances. Ne le classe pas parmi les marxistes. Et l’équilibre de sous-emploi est bien un **équilibre** (une situation stable) **avec** du chômage, pas un simple déséquilibre passager.`,
    question: {
      q: 'Pourquoi, selon Keynes, l’État doit-il intervenir en période de crise ? Expliquez le mécanisme du multiplicateur.',
      elements: [
        'Keynes (1883-1946), Théorie générale (1936), contexte de la crise de 1929.',
        'Demande effective : production et emploi dépendent de la demande anticipée (consommation + investissement).',
        'Équilibre de sous-emploi : le marché ne s’auto-corrige pas, le chômage de masse peut durer.',
        'Politique de relance : dépenses publiques, grands travaux, aides → déficit budgétaire volontaire.',
        'Multiplicateur : dépense publique → hausse des revenus → hausse de la consommation → embauches → croissance.',
      ],
      keywords: ['Keynes', 'demande effective', 'sous-emploi', 'chômage', 'relance', 'dépenses publiques|grands travaux', 'déficit', 'multiplicateur', 'consommation'],
    },
    sources: [COURS, NOTES, FICHE, 'Dossier « Crises financières » (doc. b et c)'],
  },
  {
    id: 'schumpeter',
    chapter: 'histoire',
    title: 'Joseph Schumpeter : innovation et destruction créatrice',
    summary: 'L’entrepreneur innovateur moteur de l’économie ; les innovations détruisent les anciennes activités et créent les nouvelles.',
    author: {
      name: 'Joseph Schumpeter',
      period: '1883-1950',
      courant: 'Théorie des cycles : évolutionnisme et innovation',
      idee: 'La croissance avance par vagues d’innovations portées par des entrepreneurs, qui remplacent les anciennes activités : c’est la destruction créatrice.',
      concepts: ['Entrepreneur innovateur', 'Destruction créatrice', 'Grappes d’innovations', 'Cycles longs'],
    },
    definition: `La **destruction créatrice** est le **processus permanent** par lequel **les nouvelles innovations remplacent et détruisent les anciennes activités**, en créant de nouvelles entreprises et de nouveaux emplois.`,
    explication: `Trois concepts clés :
- **L’entrepreneur innovateur** est le moteur de l’économie : audacieux, il **prend des risques** pour imposer une rupture.
- **La destruction créatrice** : les innovations font disparaître des activités devenues obsolètes et en font naître d’autres.
- **Les grappes d’innovations** : les innovations majeures arrivent **par vagues**. Une innovation de rupture en entraîne d’autres, ce qui génère des **cycles longs** de croissance et de crise.

Pour Schumpeter, les crises font partie de la dynamique du capitalisme : elles accompagnent le remplacement de l’ancien par le nouveau.

::note divergence
Tes notes écrivent que l’entrepreneur est « le moteur de l’économie circulaire ». Chez Schumpeter, il s’agit plutôt de rompre le **circuit** routinier de l’économie. Ne confonds pas avec l’« économie circulaire » au sens actuel (recyclage et réemploi).

::note complement
Ouvrages : Théorie de l’évolution économique (1911) et Capitalisme, socialisme et démocratie (1942), où apparaît l’expression « destruction créatrice ». Schumpeter distingue cinq formes d’innovation : nouveau produit, nouveau procédé, nouveau débouché, nouvelle source de matières premières, nouvelle organisation.`,
    mecanisme: `::flow
Apparition d’une innovation de rupture (exemple : le smartphone)
D’autres innovations suivent en grappe (applications, réseaux mobiles…)
Destruction des industries devenues obsolètes (exemple : l’appareil photo compact)
Nouveau cycle de croissance économique et d’emploi`,
    exemple: `L’arrivée du **smartphone** a fait reculer l’appareil photo compact, le GPS autonome ou le baladeur MP3 : des usines ferment, des métiers disparaissent. Mais de nouvelles activités naissent : développeurs d’applications, réparateurs, plateformes de streaming. Le solde peut être positif, mais la transition est douloureuse pour les secteurs détruits.`,
    retenir: [
      'Joseph Schumpeter (1883-1950) : théorie des cycles et de l’innovation.',
      'L’entrepreneur innovateur prend des risques pour imposer une rupture.',
      'Destruction créatrice : les innovations remplacent et détruisent les anciennes activités.',
      'Grappes d’innovations : les innovations arrivent par vagues et créent des cycles longs.',
    ],
    piege: `**Innovation ≠ invention** : l’invention est une découverte technique ; l’innovation est son application économique, mise sur le marché par un entrepreneur. Et la destruction créatrice n’est pas synonyme de crise : c’est un processus de renouvellement, qui détruit et crée à la fois.`,
    question: {
      q: 'Expliquez le rôle de l’entrepreneur et la notion de destruction créatrice chez Schumpeter.',
      elements: [
        'Schumpeter (1883-1950), théoricien des cycles et de l’innovation.',
        'L’entrepreneur innovateur, moteur de l’économie, prend des risques pour imposer une rupture.',
        'Destruction créatrice : les innovations remplacent et détruisent les activités obsolètes.',
        'Grappes d’innovations → cycles longs de croissance.',
        'Exemple : smartphone → déclin de l’appareil photo → nouveau cycle de croissance et d’emploi.',
      ],
      keywords: ['Schumpeter', 'entrepreneur', 'innovation', 'destruction créatrice', 'grappes', 'cycles|cycle', 'risque|risques', 'obsolète|obsolètes'],
    },
    sources: [COURS, NOTES, FICHE],
  },
  {
    id: 'croissance-endogene',
    chapter: 'histoire',
    title: 'Les théories de la croissance endogène',
    summary: 'La croissance s’auto-entretient grâce aux investissements en capital humain, technologique et public.',
    author: {
      name: 'Théoriciens de la croissance endogène',
      period: 'Fin du XXe siècle',
      courant: 'Théories modernes (nouveaux classiques)',
      idee: 'La croissance ne s’arrête pas : les investissements dans l’éducation, la recherche et les infrastructures produisent des externalités positives qui l’entretiennent.',
      concepts: ['Croissance auto-entretenue', 'Capital humain', 'Capital technologique', 'Capital public', 'Externalités positives'],
    },
    definition: `La croissance est dite **endogène** lorsqu’elle est **produite par l’économie elle-même** : elle **s’auto-entretient** grâce à des investissements qui s’auto-alimentent.`,
    explication: `Trois concepts clés :
- **Croissance auto-entretenue** : la croissance ne s’arrête pas, car les investissements se renforcent mutuellement.
- **Les trois capitaux majeurs** : le capital **humain** (éducation, compétences), le capital **technologique** (recherche et développement), le capital **public** (infrastructures).
- **Externalités positives** : l’investissement d’un acteur profite **gratuitement** à toute la société. Exemple : une découverte scientifique peut être réutilisée par d’autres chercheurs et entreprises.

Ces externalités justifient une **intervention de l’État** : comme le bénéfice est collectif, les acteurs privés investissent trop peu dans l’éducation, la recherche ou les infrastructures.

::note complement
Auteurs souvent associés à chaque capital : Paul Romer (1986, innovation et R&D), Robert Lucas (1988, capital humain), Robert Barro (1990, infrastructures publiques). Dans les modèles antérieurs, le progrès technique était « exogène », c’est-à-dire tombé du ciel. Ici, les externalités évitent l’essoufflement : on échappe à l’état stationnaire de Ricardo.`,
    mecanisme: `::flow
Investissement massif dans l’éducation (capital humain)
Diffusion des connaissances et des innovations dans l’économie
Gains de productivité globaux
Croissance durable, qui finance de nouveaux investissements`,
    exemple: `Un pays augmente son budget d’enseignement supérieur et de recherche publique. Les ingénieurs formés créent des entreprises, les découvertes des laboratoires sont reprises par l’industrie, de nouvelles routes et réseaux numériques réduisent les coûts de tout le monde. La productivité progresse, les recettes fiscales augmentent, ce qui permet d’investir encore : le cercle est vertueux.`,
    retenir: [
      'Fin du XXe siècle : la croissance est endogène, c’est-à-dire produite par l’économie elle-même.',
      'Trois capitaux : humain (éducation), technologique (R&D), public (infrastructures).',
      'Externalités positives : l’investissement d’un acteur profite gratuitement à toute la société.',
      'Croissance auto-entretenue et rôle justifié de l’État dans l’éducation, la recherche et les infrastructures.',
    ],
    piege: `« Endogène » signifie que la croissance vient **de l’intérieur** du système économique (les choix d’investissement), et non d’un facteur extérieur. Ne confonds pas non plus **externalité positive** (un bénéfice gratuit pour les autres) et simple bénéfice privé.`,
    question: {
      q: 'Que montrent les théories de la croissance endogène ? Quel rôle donnent-elles à l’État ?',
      elements: [
        'Théories de la fin du XXe siècle : la croissance est auto-entretenue.',
        'Trois capitaux : humain (éducation), technologique (R&D), public (infrastructures).',
        'Externalités positives : les investissements d’un acteur profitent gratuitement à toute la société.',
        'Cercle vertueux : éducation → diffusion des connaissances → gains de productivité → croissance durable.',
        'Rôle de l’État : financer l’éducation, la recherche et les infrastructures, sous-financées par le privé.',
      ],
      keywords: ['endogène', 'auto-entretenue|auto entretenue|autoentretenue', 'capital humain', 'technologique|recherche', 'capital public|infrastructures', 'externalités|externalité', 'productivité', 'éducation'],
    },
    sources: [COURS, NOTES, FICHE],
  },
];
