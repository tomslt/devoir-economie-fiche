import type { ExamQuestion, Keyword, Sujet } from './types';

// Sujets blancs : trois questions par sujet, dans l’ordre annoncé par le professeur
// (grands auteurs, financement, crises économiques et financières).

const kw = (...items: string[]): Keyword[] =>
  items.map((s) => {
    const variants = s.split('|');
    return { label: variants[0], variants };
  });

export const examQuestions: ExamQuestion[] = [
  // ——— Sujet A ———
  {
    id: 'qa1',
    chapter: 'histoire',
    title: 'Les grandes théories et les principaux auteurs',
    prompt: 'Présentez les grandes théories économiques et les principaux auteurs qui ont marqué l’histoire de la pensée économique.',
    minutes: 25,
    model: `**Introduction.** La pensée économique cherche à expliquer d’où vient la richesse et comment elle se crée et se répartit. Du XVIe à la fin du XXe siècle, les auteurs s’opposent surtout sur une question : faut-il faire confiance au marché ou à l’intervention de l’État ?

**1. Les précurseurs (XVIe-XVIIIe siècle).** Pour les **mercantilistes**, la richesse est l’accumulation de **métaux précieux** : l’État doit protéger le marché national (barrières douanières) et soutenir les **manufactures** pour exporter plus qu’il n’importe ; Jean Bodin montre qu’une hausse de la monnaie peut faire monter les prix. Les **physiocrates** (Quesnay, Tableau économique) pensent au contraire que seule la **terre** crée un surplus, qui circule entre classe productive, propriétaires et classe stérile ; l’État doit « **laisser faire, laisser passer** ».

**2. L’école classique.** **Adam Smith** (1723-1790) fonde l’économie : la **main invisible** transforme les intérêts individuels en intérêt général, la **division du travail** accroît la productivité, la valeur vient du **travail**. **David Ricardo** (1772-1823) défend le **libre-échange** : grâce aux **avantages comparatifs**, le commerce est un **jeu à somme positive** ; à long terme, les rendements décroissants mènent à l’état stationnaire.

**3. Critiques et nouvelles approches au XIXe siècle.** **Karl Marx** (1818-1883) retourne la valeur-travail contre le capitalisme : le profit vient de la **plus-value**, travail non payé de l’ouvrier ; la **lutte des classes** et la **baisse tendancielle du taux de profit** conduisent aux crises. Les **néoclassiques** raisonnent sur un **homo economicus** rationnel, l’**utilité marginale** et l’**équilibre général** : avec des prix flexibles, les marchés atteignent le plein emploi.

**4. Le XXe siècle : l’État en débat.** **Keynes** (1883-1946), après la crise de 1929, montre que la **demande effective** peut être insuffisante : c’est l’**équilibre de sous-emploi**, qui justifie une **politique de relance** (multiplicateur). **Hayek** (école autrichienne) lui oppose l’**ordre spontané** du marché et les **prix-signaux**. **Schumpeter** place l’**entrepreneur innovateur** et la **destruction créatrice** au cœur des cycles ; les théories de la **croissance endogène** montrent que le capital **humain, technologique et public** entretient la croissance grâce aux **externalités positives**.

**Conclusion.** De l’or des mercantilistes au capital humain, la source de la richesse a changé de nature ; le débat entre marché et État, lui, ressurgit à chaque crise, de 1929 à 2008.`,
    notions: ['mercantilistes', 'physiocrates', 'smith', 'ricardo', 'marx', 'neoclassiques', 'hayek', 'keynes', 'schumpeter', 'croissance-endogene'],
    keywords: kw('mercantilistes|mercantilisme', 'physiocrates|Quesnay', 'main invisible', 'division du travail', 'avantages comparatifs|avantage comparatif', 'plus-value|plus value', 'utilité marginale', 'homo economicus', 'demande effective', 'sous-emploi', 'ordre spontané', 'destruction créatrice', 'croissance endogène|endogène', 'État'),
    mecanismes: ['Mécanisme mercantiliste : barrières douanières et soutien aux manufactures → excédent → accumulation d’or.', 'Main invisible : intérêt personnel → concurrence et prix → intérêt général.', 'Plus-value : valeur créée − salaire = profit capté (100 € / 30 € / 70 €).', 'Multiplicateur keynésien : dépense publique → revenus → consommation → emploi.'],
    exemples: ['Manufacture d’épingles (Smith).', 'Drap anglais et vin portugais (Ricardo).', 'Smartphone et appareil photo (Schumpeter).', 'Crise de 1929 et Théorie générale (Keynes).'],
    oublis: ['Oublier les dates ou le courant de chaque auteur.', 'Citer des auteurs sans définir leurs concepts.', 'Négliger le fil conducteur : le rôle de l’État et du marché.', 'Oublier Hayek ou la croissance endogène, pourtant au programme.'],
    grille: [
      { critere: 'Introduction avec une problématique (marché ou État ?)', points: 1 },
      { critere: 'Mercantilistes et physiocrates correctement présentés', points: 1 },
      { critere: 'Smith et Ricardo : concepts définis', points: 1.5 },
      { critere: 'Marx et néoclassiques : concepts définis', points: 1.5 },
      { critere: 'Keynes, Hayek, Schumpeter et croissance endogène', points: 1.5 },
      { critere: 'Conclusion et fil conducteur', points: 0.5 },
    ],
  },
  {
    id: 'qa2',
    chapter: 'financement',
    title: 'Financement interne et externe',
    prompt: 'Distinguez financement interne et financement externe des entreprises, puis financement direct et financement indirect. Illustrez votre réponse.',
    context: 'Une entreprise dispose d’un autofinancement de 125 000 € et souhaite acheter une machine de 300 000 €.',
    minutes: 20,
    model: `**Introduction.** Pour investir, une entreprise doit trouver des ressources. Elle peut utiliser ses propres fonds (financement interne) ou ceux d’autres agents (financement externe), qui passent soit par une banque, soit par les marchés financiers.

**1. Le financement interne : l’autofinancement.** L’entreprise finance ses investissements avec ses **bénéfices conservés** et ses **amortissements** : autofinancement = amortissements + bénéfices conservés. On l’obtient à partir du chiffre d’affaires : VA = CA − consommations intermédiaires ; EBE = VA − salaires − impôts sur la production ; bénéfice conservé = EBE − intérêts − dividendes − IS − amortissements. Avantages : **indépendance** et absence d’intérêts. Limite : il est souvent **insuffisant**.

**2. Le financement externe, quand l’autofinancement ne suffit pas.** Ici, avec 125 000 € d’autofinancement pour 300 000 € d’investissement, il manque **175 000 €**.
- **Financement indirect** : la **banque** sert d’**intermédiaire** entre épargnants et emprunteurs ; elle accorde un **crédit** et supporte le risque (intermédiation bancaire).
- **Financement direct** : l’entreprise émet des titres sur les **marchés financiers** : des **actions** (titres de propriété, rémunérés par des dividendes) ou des **obligations** (titres de créance, rémunérés par des intérêts).

**3. Un accès inégal.** En France en 2017, les **PME** se financent à **83 %** par crédit bancaire et à **7 %** seulement sur les marchés, alors que les **grandes entreprises** recourent aux marchés pour **73 %** de leurs dettes : taille et notoriété conditionnent l’accès au financement direct.

**Conclusion.** L’entreprise combine ces modes de financement : l’autofinancement d’abord, puis le crédit bancaire ou les marchés, selon sa taille et ses besoins.`,
    notions: ['autofinancement', 'financement-externe', 'actions-obligations', 'capacite-besoin'],
    keywords: kw('financement interne', 'autofinancement', 'amortissements', 'bénéfices conservés|bénéfice conservé', 'financement externe', 'indirect', 'direct', 'banque|bancaire', 'intermédiaire|intermédiation', 'marchés financiers', 'actions', 'obligations', '175 000|175000', 'PME'),
    mecanismes: ['Autofinancement = amortissements + bénéfices conservés.', 'Besoin de financement externe = investissement − autofinancement.', 'Indirect : épargnants → banque → emprunteur. Direct : épargnants → titres → entreprise.'],
    exemples: ['Cas Najma (125 000 € pour une machine de 300 000 €).', 'PME : 83 % de crédit bancaire ; grandes entreprises : 73 % de marchés.'],
    oublis: ['Ne pas chiffrer le besoin de financement externe (175 000 €).', 'Confondre direct et indirect.', 'Oublier de préciser la nature juridique des actions et des obligations.'],
    grille: [
      { critere: 'Définition du financement interne et de l’autofinancement', points: 1.5 },
      { critere: 'Calcul du besoin de financement externe (175 000 €)', points: 1 },
      { critere: 'Distinction direct / indirect correctement expliquée', points: 1.5 },
      { critere: 'Actions et obligations mentionnées et distinguées', points: 1 },
      { critere: 'Illustration par les données du dossier (PME, grandes entreprises)', points: 1 },
    ],
  },
  {
    id: 'qa3',
    chapter: 'crises',
    title: 'La crise de 1929',
    prompt: 'Expliquez le déroulement de la crise de 1929 et ses conséquences économiques et sociales.',
    minutes: 25,
    model: `**Introduction.** La crise de 1929 commence par un krach boursier à Wall Street et se transforme en Grande Dépression mondiale. Elle montre comment une crise financière peut se propager à l’économie réelle.

**1. Les causes : une prospérité déséquilibrée.** Les années 1920 sont marquées par la **prospérité** et un **boom des profits**, mais les **salaires** progressent peu alors que la **production** explose : c’est le déséquilibre entre **surproduction et sous-consommation**. Le **crédit** abondant alimente la **spéculation boursière** : le Dow Jones est multiplié par 3,5 (environ + 250 % de 1920 à 1929) et le crédit au secteur privé (+ 54 %) progresse plus vite que le PIB (+ 46 %).

**2. Le krach et la crise bancaire.** Le **jeudi 24 octobre 1929**, la bulle éclate : tout le monde vend. Le Dow Jones perd environ **85 %** jusqu’en 1932. Les déposants paniquent (**panique bancaire**), les banques qui ne récupèrent pas leurs prêts font **faillite** et les autres resserrent le crédit : c’est l’**arrêt du crédit**.

**3. La Grande Dépression.** Sans crédit, la **demande** et la **production** s’effondrent, les entreprises font faillite : **la crise nourrit la crise** (chômage → baisse des revenus → baisse de la demande). Aux États-Unis, le chômage passe d’environ **3 % à 25 %** (1929-1933), le PIB réel recule d’environ **27 %** et les prix baissent d’environ **10 % par an** (**déflation**), ce qui alourdit les dettes. Le **rapatriement des capitaux** américains propage la crise à l’Europe : la production industrielle mondiale baisse d’environ 30 % et le commerce international d’environ 26 %.

**4. Conséquences sociales et réponses.** Misère, révoltes et manifestations se multiplient. Roosevelt lance le **New Deal** (fermeture temporaire des banques, grands travaux) et **Keynes** théorise en 1936 la nécessité de soutenir la demande.

**Conclusion.** La crise de 1929 illustre la chaîne krach → faillites bancaires → contraction du crédit → déflation ; ses leçons ont guidé la réponse à la crise de 2008.`,
    notions: ['crise-1929', 'bulles', 'panique-bancaire', 'deflation-dette'],
    keywords: kw('surproduction', 'sous-consommation', 'crédit', 'spéculation', 'krach', '24 octobre|octobre 1929', 'panique bancaire|faillites bancaires', 'chômage', 'déflation', 'Grande Dépression', 'internationalisation|mondiale|rapatriement', 'New Deal|Roosevelt', 'Keynes'),
    mecanismes: ['Crédit abondant → spéculation → bulle → krach.', 'Krach → faillites bancaires → arrêt du crédit → baisse de la demande et de la production.', 'Cercle vicieux : chômage → revenus en baisse → demande en baisse → production en baisse.', 'Déflation → poids réel des dettes en hausse.'],
    exemples: ['Dow Jones + 250 % puis − 85 %.', 'Chômage américain de 3 % à 25 %.', 'Production industrielle mondiale − 30 %.', 'New Deal de Roosevelt.'],
    oublis: ['Oublier les causes réelles (surproduction, sous-consommation).', 'Ne pas expliquer le passage de la crise financière à la crise économique.', 'Oublier l’internationalisation de la crise.', 'Écrire les baisses sans signe moins.'],
    grille: [
      { critere: 'Causes : surproduction, sous-consommation, crédit et spéculation', points: 1.5 },
      { critere: 'Krach et crise bancaire', points: 1.5 },
      { critere: 'Mécanisme de la Grande Dépression (cercle vicieux, déflation)', points: 1.5 },
      { critere: 'Chiffres tirés des documents', points: 1 },
      { critere: 'Internationalisation, conséquences sociales et réponses', points: 1.5 },
    ],
  },

  // ——— Sujet B ———
  {
    id: 'qb1',
    chapter: 'histoire',
    title: 'Smith, Keynes et Hayek : le rôle de l’État',
    prompt: 'Le rôle de l’État dans l’économie : comparez les analyses d’Adam Smith, de John Maynard Keynes et de Friedrich Hayek.',
    minutes: 25,
    model: `**Introduction.** Le rôle de l’État divise les économistes. Trois auteurs permettent de comparer les positions : Adam Smith, fondateur du libéralisme, Keynes, qui justifie l’intervention, et Hayek, qui la combat.

**1. Adam Smith : un marché qui s’autorégule.** Pour Smith (1723-1790), la **main invisible** conduit les individus qui cherchent leur intérêt personnel à servir l’intérêt général, grâce à la **concurrence** et aux **prix**. Le marché **s’autorégule** ; le rôle de l’État est **limité**.

**2. Keynes : l’État au secours du marché.** Après la crise de 1929, Keynes (1883-1946) montre que la production et l’emploi dépendent de la **demande effective**. Si elle est insuffisante, l’économie peut rester bloquée dans un **équilibre de sous-emploi**, avec un chômage de masse. L’État doit alors mener une **politique de relance** (grands travaux, aides), financée par un **déficit volontaire** : par l’effet **multiplicateur**, la dépense publique augmente les revenus, la consommation, la production et l’emploi.

**3. Hayek : l’intervention, source de crises et de servitude.** Hayek (1899-1992, école autrichienne) voit dans le marché un **ordre spontané** et dans les **prix** des **signaux** qui transmettent des informations dispersées. Quand l’État fixe un prix ou injecte de la monnaie, il **fausse ces signaux** : les entreprises font de mauvais investissements, ce qui provoque des crises et menace les **libertés** (La route de la servitude).

**4. Bilan de la comparaison.** Smith et Hayek font confiance au marché, Keynes non. Hayek va plus loin que Smith dans le rejet de l’intervention, tandis que Keynes ne cherche pas à abolir le marché : il veut le **sauver** en corrigeant ses défaillances.

**Conclusion.** Ce débat se rejoue à chaque crise : en 2008, les plans de relance ont marqué un « retour de Keynes ».`,
    notions: ['smith', 'keynes', 'hayek'],
    keywords: kw('main invisible', 'autorégul', 'intérêt général', 'demande effective', 'sous-emploi', 'relance', 'déficit', 'multiplicateur', 'ordre spontané', 'signaux|signal', 'libertés|liberté', 'État'),
    mecanismes: ['Main invisible : intérêt personnel → concurrence → intérêt général.', 'Multiplicateur : dépense publique → revenus → consommation → embauches.', 'Effet pervers selon Hayek : prix faussés → mauvais investissements → crise.'],
    exemples: ['Le boulanger de Smith.', 'New Deal et plans de relance de 2008 (Keynes).', 'Prix bloqué par l’État et pénuries (Hayek).'],
    oublis: ['Présenter les auteurs sans les comparer.', 'Faire de Keynes un adversaire du marché.', 'Confondre Hayek avec un auteur classique.'],
    grille: [
      { critere: 'Introduction et problématique', points: 0.5 },
      { critere: 'Smith : main invisible et rôle limité de l’État', points: 1.5 },
      { critere: 'Keynes : demande effective, sous-emploi, relance, multiplicateur', points: 2 },
      { critere: 'Hayek : ordre spontané, prix-signaux, effet pervers', points: 1.5 },
      { critere: 'Comparaison explicite et conclusion', points: 1.5 },
    ],
  },
  {
    id: 'qb2',
    chapter: 'financement',
    title: 'Le marché des fonds prêtables',
    prompt: 'Qu’est-ce que le marché des fonds prêtables ? Expliquez la formation du taux d’intérêt d’équilibre et les situations de pénurie et d’excédent. Que se passe-t-il lorsque l’État emprunte massivement ?',
    minutes: 20,
    model: `**Introduction.** Le taux d’intérêt est le prix de l’argent. Le modèle du marché des fonds prêtables (Krugman et Wells) explique comment il se forme.

**1. Un modèle simplifié.** On suppose un marché unique où se rencontrent ceux qui veulent **prêter** (les **épargnants**, agents à capacité de financement) et ceux qui veulent **emprunter** (les **entreprises** qui ont des projets d’investissement). Le **prix** de ce marché est le **taux d’intérêt**.
- L’**offre** de fonds est **croissante** avec le taux : plus il est élevé, plus épargner est récompensé.
- La **demande** est **décroissante** : plus le taux est élevé, moins de projets restent rentables.

**2. L’équilibre.** Le taux d’**équilibre** r* égalise quantité offerte et quantité demandée (dans le dossier, **r* = 8 %** pour **Q* = 300**).

**3. Pénurie et excédent.** À **4 %**, l’emprunt est bon marché mais l’épargne peu rémunérée : la demande dépasse l’offre, il y a **pénurie** de fonds et le taux tend à **monter**. À **12 %**, l’offre dépasse la demande : il y a **excédent** et le taux tend à **baisser**.

**4. Quand l’État emprunte.** Pour financer un déficit, l’État émet des obligations : la **demande** de fonds prêtables augmente et la courbe se **déplace vers la droite** (D → D2). Le taux d’équilibre monte (de 8 % à 12 % dans le dossier) ; des projets privés deviennent non rentables : c’est l’**effet d’éviction**. La banque centrale peut le limiter en augmentant l’offre de monnaie.

**Conclusion.** Le taux d’intérêt n’est pas fixé arbitrairement : il résulte de la rencontre de l’épargne et de l’investissement, et il réagit aux besoins de financement de l’État.`,
    notions: ['fonds-pretables', 'taux-interet', 'effet-eviction'],
    keywords: kw('fonds prêtables|fonds pretables', 'épargnants|épargne', 'emprunteurs|investissement', 'offre', 'demande', 'taux d’intérêt|taux d interet', 'équilibre', 'pénurie', 'excédent', '8 %|8%', 'déplace|déplacement', 'éviction'),
    mecanismes: ['Offre croissante, demande décroissante, équilibre à leur intersection.', 'Taux < r* → pénurie → hausse du taux ; taux > r* → excédent → baisse du taux.', 'Emprunt public → demande ↑ → taux ↑ → investissement privé ↓.'],
    exemples: ['Équilibre du dossier : 8 % et 300.', 'Taux de 4 % (pénurie) et de 12 % (excédent).', 'Effet d’éviction : 8 % → 12 %.'],
    oublis: ['Inverser pénurie et excédent.', 'Ne pas dire qui offre et qui demande.', 'Oublier de justifier le sens des courbes.', 'Confondre déplacement sur la courbe et déplacement de la courbe.'],
    grille: [
      { critere: 'Définition du modèle et des acteurs', points: 1.5 },
      { critere: 'Sens des courbes justifié', points: 1 },
      { critere: 'Équilibre correctement défini', points: 1 },
      { critere: 'Pénurie et excédent avec des taux précis', points: 1.5 },
      { critere: 'Effet de l’emprunt public (déplacement de la demande)', points: 1 },
    ],
  },
  {
    id: 'qb3',
    chapter: 'crises',
    title: 'La titrisation et la crise de 2008',
    prompt: 'Pourquoi la titrisation des crédits immobiliers subprimes a-t-elle contribué à l’aggravation de la crise de 2008 ?',
    minutes: 20,
    model: `**Introduction.** La crise de 2008 part de crédits immobiliers risqués (les subprimes) accordés à des ménages américains peu solvables. La titrisation a transformé ce problème local en crise financière mondiale.

**1. Le mécanisme de la titrisation.** La **titrisation** consiste à **transformer des crédits en titres financiers** revendables. La **banque** cède ses créances à un organisme de titrisation (**SPV**), qui les **regroupe** et les émet sous forme de **titres** (ABS, **MBS**, CDO). Ces titres sont achetés par des **investisseurs** du monde entier : fonds spéculatifs, fonds de pension, banques, collectivités, particuliers.

**2. Une incitation à prêter davantage, et plus mal.** En revendant ses crédits, la banque **ne supporte plus le risque** de non-remboursement : elle est moins vigilante et multiplie les crédits **subprimes**. La titrisation permet aussi de **contourner les ratios de solvabilité**, puisque les crédits sortent du bilan.

**3. La diffusion des risques.** Quand les prix immobiliers baissent, les ménages ne remboursent plus (**défauts**, saisies). Les pertes touchent tous les détenteurs de titres, partout dans le monde : la titrisation a **diffusé le risque** dans tout le système financier (**contagion**).

**4. L’opacité et la crise de confiance.** Les titres mélangent crédits sains et toxiques : **personne ne sait qui détient quoi**. Les banques cessent de se prêter (**gel du marché interbancaire**), les fonds propres s’épuisent, des faillites surviennent (**Lehman Brothers**) : la crise financière devient une crise économique (credit crunch).

**Conclusion.** La titrisation n’a pas fait disparaître le risque : elle l’a déplacé, dispersé et rendu invisible. C’est pourquoi la régulation (Bâle III, Union bancaire) cherche à mieux surveiller les banques.`,
    notions: ['titrisation', 'subprimes', 'panique-bancaire', 'regulation-bale'],
    keywords: kw('titrisation', 'subprimes', 'titres', 'SPV|organisme de titrisation', 'MBS|CDO|ABS', 'risque|risques', 'diffus|diffusion|contagion', 'confiance|opacité', 'défaut|défauts', 'Lehman', 'ratios|solvabilité', 'interbancaire'),
    mecanismes: ['Banque → SPV → titres → investisseurs.', 'Transfert du risque → moindre vigilance → plus de subprimes.', 'Défauts → pertes diffusées → opacité → gel du crédit → faillites.'],
    exemples: ['Faillite de Lehman Brothers (septembre 2008).', 'Pertes sur les titres garantis par des hypothèques (MBS).'],
    oublis: ['Ne pas définir la titrisation.', 'Oublier la diffusion mondiale du risque.', 'Oublier l’opacité et la crise de confiance.'],
    grille: [
      { critere: 'Définition et mécanisme de la titrisation', points: 1.5 },
      { critere: 'Incitation à prêter plus de crédits risqués', points: 1.5 },
      { critere: 'Diffusion et contagion des risques', points: 1.5 },
      { critere: 'Opacité, crise de confiance et faillites', points: 1.5 },
      { critere: 'Conclusion (risque déplacé, régulation)', points: 1 },
    ],
  },

  // ——— Sujet C ———
  {
    id: 'qc1',
    chapter: 'histoire',
    title: 'D’où vient la richesse ? Des mercantilistes à Ricardo',
    prompt: 'D’où vient la richesse des nations selon les mercantilistes, les physiocrates, Adam Smith et David Ricardo ?',
    minutes: 25,
    model: `**Introduction.** La question de l’origine de la richesse est au cœur de la naissance de l’économie moderne (XVIe-XIXe siècle). Les réponses évoluent de l’or vers la terre, puis vers le travail et l’échange.

**1. Les mercantilistes : la richesse, c’est l’or.** Aux XVIe-XVIIe siècles, la richesse d’une nation repose sur ses **métaux précieux**, sa population et l’action de l’État. Il faut **exporter au maximum et importer au minimum** : barrières douanières et soutien aux **manufactures** font entrer l’or dans les caisses de l’État. Jean Bodin observe qu’une hausse de la monnaie fait monter les prix.

**2. Les physiocrates : la richesse vient de la terre.** Au XVIIIe siècle, **Quesnay** affirme que seule l’**agriculture** produit un **surplus**. Son **Tableau économique** montre comment ce surplus circule de la classe productive (agriculteurs) vers les propriétaires puis vers la classe stérile (artisans, commerçants). L’État doit « **laisser faire, laisser passer** ».

**3. Adam Smith : la richesse vient du travail.** Pour Smith, la richesse provient du **travail annuel** de la nation, et non de l’or stocké (**valeur-travail**). La **division du travail** multiplie la productivité (manufacture d’épingles) et la **main invisible** coordonne les intérêts individuels au service de l’intérêt général.

**4. David Ricardo : la richesse vient aussi de l’échange.** Ricardo montre que chaque pays gagne à se **spécialiser** selon ses **avantages comparatifs** (drap anglais, vin portugais) : le libre-échange est un **jeu à somme positive**. Mais les **rendements décroissants** de la terre mènent à un **état stationnaire**.

**Conclusion.** Des mercantilistes à Ricardo, on passe d’une richesse-stock (l’or) à une richesse-flux (la production), et d’un État protecteur à un marché libre.`,
    notions: ['mercantilistes', 'physiocrates', 'smith', 'ricardo'],
    keywords: kw('métaux précieux|or', 'exporter|exportations', 'protectionnisme|barrières douanières', 'agriculture|terre', 'surplus', 'Quesnay|Tableau économique', 'laissez faire', 'valeur-travail|valeur travail', 'division du travail', 'main invisible', 'avantages comparatifs|avantage comparatif', 'somme positive', 'état stationnaire'),
    mecanismes: ['Mercantilisme : protection et manufactures → excédent → or.', 'Circuit de Quesnay : classe productive → propriétaires → classe stérile.', 'Spécialisation selon l’avantage comparatif → hausse de la production mondiale.'],
    exemples: ['Manufacture d’épingles.', 'Drap anglais et vin portugais.'],
    oublis: ['Oublier le rôle de l’État dans chaque courant.', 'Confondre avantage comparatif et avantage absolu.', 'Oublier Jean Bodin ou le Tableau économique.'],
    grille: [
      { critere: 'Introduction et fil conducteur', points: 1 },
      { critere: 'Mercantilistes', points: 1.5 },
      { critere: 'Physiocrates', points: 1.5 },
      { critere: 'Adam Smith', points: 1.5 },
      { critere: 'David Ricardo', points: 1.5 },
    ],
  },
  {
    id: 'qc2',
    chapter: 'financement',
    title: 'Revenu disponible et capacité de financement',
    prompt: '1) Calculez le revenu disponible annuel de Karim, son épargne et son taux d’épargne. 2) Est-il en capacité ou en besoin de financement ? 3) Expliquez la différence entre capacité et besoin de financement, et le rôle du financement de l’économie.',
    context: 'Karim perçoit un salaire brut de 2 400 € par mois et 150 € d’aide au logement. Ses cotisations sociales salariales s’élèvent à 360 € et son impôt sur le revenu à 190 € par mois. Il consomme 75 % de son revenu disponible et consacre 4 000 € par an au remboursement de son appartement.',
    minutes: 20,
    model: `**1. Calculs.**

::formula
Revenu disponible mensuel = 2 400 + 150 − 360 − 190 = 2 000 €
Revenu disponible annuel = 2 000 × 12 = 24 000 €
Consommation = 24 000 × 0,75 = 18 000 € ; épargne = 24 000 − 18 000 = 6 000 €
Taux d’épargne = 6 000 ÷ 24 000 × 100 = 25 %
Capacité ou besoin = 6 000 − 4 000 = + 2 000 €

Karim est en **capacité de financement** de **2 000 €**.

**2. Capacité et besoin de financement.** Un agent est en **capacité** de financement quand son **épargne dépasse son investissement** : il finance ses projets et peut prêter le reste. Il est en **besoin** de financement dans le cas inverse. En général, les **ménages** sont en capacité, les **entreprises** et les **administrations publiques** en besoin. Un agent en besoin peut épargner, mais pas assez pour couvrir ses investissements.

**3. Le financement de l’économie.** C’est le transfert des fonds des agents à capacité (comme Karim, s’il place ses 2 000 € sur un livret) vers les agents à besoin : soit **indirectement**, par l’intermédiaire des **banques** (crédit), soit **directement**, sur les **marchés financiers** (actions, obligations). Le **taux d’intérêt** rémunère le prêteur et coûte à l’emprunteur.`,
    notions: ['revenu-disponible', 'capacite-besoin', 'financement-externe'],
    keywords: kw('revenu disponible', '24 000|24000', 'épargne', '6 000|6000', 'taux d’épargne|taux d epargne', '25 %|25%', 'capacité de financement', '2 000|2000', 'besoin de financement', 'investissement', 'banque|banques', 'marchés financiers'),
    mecanismes: ['RD = revenus primaires + transferts − prélèvements obligatoires.', 'Épargne = RD − consommation ; capacité = épargne − investissement.', 'Financement de l’économie : des agents à capacité vers les agents à besoin.'],
    exemples: ['Cas de Karim (capacité de 2 000 €).', 'Cas de Nadège dans le dossier (capacité de 4 800 €).'],
    oublis: ['Oublier de multiplier par 12.', 'Calculer le taux d’épargne sur la consommation au lieu du revenu disponible.', 'Oublier de retirer l’investissement pour trouver la capacité.'],
    grille: [
      { critere: 'Revenu disponible annuel (24 000 €)', points: 1.5 },
      { critere: 'Épargne (6 000 €) et taux d’épargne (25 %)', points: 1.5 },
      { critere: 'Capacité de financement (2 000 €) correctement interprétée', points: 1 },
      { critere: 'Définitions capacité / besoin', points: 1 },
      { critere: 'Rôle du financement de l’économie (direct / indirect)', points: 1 },
    ],
  },
  {
    id: 'qc3',
    chapter: 'crises',
    title: 'Les bulles spéculatives',
    prompt: 'Qu’est-ce qu’une bulle spéculative ? Expliquez sa formation et son éclatement en mobilisant les notions de mimétisme et de prophétie autoréalisatrice, et illustrez par des exemples historiques.',
    minutes: 25,
    model: `**Introduction.** L’histoire du capitalisme est rythmée par des bulles spéculatives, de la tulipomanie de 1637 à la bulle immobilière de 2006. Leur formation et leur éclatement s’expliquent largement par le comportement des investisseurs.

**1. Définitions.** La **spéculation** consiste à acheter un actif pour le revendre plus tard en anticipant une variation de prix (Kaldor). Une **bulle** est une hausse rapide et durable du prix d’un actif, **déconnectée de sa valeur fondamentale** (bénéfices, revenus futurs).

**2. La formation de la bulle.** La hausse des prix attire des **achats spéculatifs**, qui font encore monter les prix : c’est l’**euphorie** (la « mania »). Les investisseurs **imitent** la majorité (**mimétisme**) : comme dans le **concours de beauté** de Keynes, chacun achète ce que les autres vont acheter. Leurs achats font monter les cours, ce qui **valide** leurs anticipations : c’est une **prophétie autoréalisatrice**. Selon la **rationalité spéculative** (Orléan), il est individuellement rationnel de suivre le marché, même quand on pense l’actif surévalué. Les bulles accompagnent souvent une **innovation** (internet) ou une innovation financière (marché à terme, titrisation).

**3. L’éclatement.** Un signal de retournement apparaît, chacun anticipe la baisse et **vend** : la baisse se réalise (**krach**). On retrouve les quatre phases du dossier : phase cachée, prise de conscience, mania, éclatement.

**4. Exemples.** **Tulipomanie** (1637) : grâce aux contrats à terme, un bulbe vaut l’équivalent de 100 000 € avant le krach. **Bulle internet** : le Nasdaq passe d’environ 800 à 5 000 points (1994-2000), puis s’effondre. **Immobilier américain** : l’indice des prix passe d’environ 100 à 190 entre 2000 et 2006, avant la crise des subprimes. **1929** : le Dow Jones est multiplié par 3,5 avant de perdre 85 %.

**Conclusion.** Une bulle peut naître sans irrationalité individuelle ; son éclatement gaspille des ressources et peut déclencher une crise économique, ce qui justifie la régulation.`,
    notions: ['bulles', 'mimetisme', 'naissance-bourse'],
    keywords: kw('spéculation|spéculatif', 'bulle', 'valeur fondamentale', 'euphorie|mania', 'mimétisme|mimétique|mimétiques', 'concours de beauté', 'prophétie autoréalisatrice|autoréalisatrice', 'rationalité', 'krach', 'éclatement|éclate', 'tulipe|tulipomanie', 'internet', 'immobilier|immobilière'),
    mecanismes: ['Hausse → achats spéculatifs → hausse → euphorie → éclatement → krach.', 'Mimétisme : imiter la majorité plutôt que se fier à la valeur fondamentale.', 'Prophétie autoréalisatrice : l’anticipation provoque l’événement anticipé.'],
    exemples: ['Tulipomanie (1637).', 'Bulle internet (2000).', 'Bulle immobilière américaine (2006).', 'Krach de 1929.'],
    oublis: ['Ne pas définir la valeur fondamentale.', 'Présenter les bulles comme purement irrationnelles.', 'Citer des exemples sans les relier au mécanisme.'],
    grille: [
      { critere: 'Définitions (spéculation, bulle, valeur fondamentale)', points: 1.5 },
      { critere: 'Formation : mimétisme et prophétie autoréalisatrice', points: 2 },
      { critere: 'Éclatement et phases de la bulle', points: 1.5 },
      { critere: 'Au moins deux exemples historiques précis', points: 1.5 },
      { critere: 'Conclusion', points: 0.5 },
    ],
  },

  // ——— Sujet D ———
  {
    id: 'qd1',
    chapter: 'histoire',
    title: 'Innovation et croissance : Schumpeter et la croissance endogène',
    prompt: 'En quoi l’innovation et l’accumulation des connaissances sont-elles au cœur de la croissance selon Schumpeter et les théories de la croissance endogène ?',
    minutes: 20,
    model: `**Introduction.** Au XXe siècle, plusieurs auteurs cherchent les moteurs de la croissance de long terme. Schumpeter les trouve dans l’innovation ; les théories de la croissance endogène dans l’accumulation de capital humain, technologique et public.

**1. Schumpeter : l’innovation, moteur des cycles.** Pour Schumpeter (1883-1950), le moteur de l’économie est l’**entrepreneur innovateur**, qui prend des **risques** pour imposer une rupture. Les innovations détruisent les activités devenues obsolètes et en créent de nouvelles : c’est la **destruction créatrice** (le smartphone a fait reculer l’appareil photo compact tout en créant de nouveaux métiers). Comme les innovations majeures arrivent en **grappes**, l’économie avance par **cycles longs**.

**2. La croissance endogène : une croissance qui s’auto-entretient.** À la fin du XXe siècle, ces théories montrent que la croissance est produite par l’économie elle-même (**endogène**), grâce à trois capitaux : **humain** (éducation), **technologique** (recherche et développement) et **public** (infrastructures). Leurs **externalités positives** (une découverte profite gratuitement à d’autres) entretiennent un **cercle vertueux** : éducation → diffusion des connaissances → gains de productivité → croissance durable.

**3. Points communs et différences.** Les deux approches placent la **connaissance** et l’**innovation** au cœur de la croissance. Mais Schumpeter insiste sur l’entrepreneur et l’instabilité (destruction, cycles), alors que la croissance endogène insiste sur l’accumulation et justifie l’**intervention de l’État** pour financer éducation, recherche et infrastructures, que le privé finance trop peu.

**Conclusion.** Ces analyses rompent avec l’idée d’un état stationnaire (Ricardo) : tant que l’on innove et que l’on investit dans les connaissances, la croissance peut durer.`,
    notions: ['schumpeter', 'croissance-endogene'],
    keywords: kw('Schumpeter', 'entrepreneur', 'innovation', 'destruction créatrice', 'grappes', 'cycles|cycle', 'endogène', 'capital humain', 'technologique|recherche', 'infrastructures|capital public', 'externalités|externalité', 'productivité', 'État'),
    mecanismes: ['Innovation de rupture → destruction des activités obsolètes → nouveau cycle de croissance.', 'Éducation → diffusion des connaissances → gains de productivité → croissance durable.'],
    exemples: ['Smartphone et appareil photo.', 'Recherche scientifique publique (externalité positive).'],
    oublis: ['Confondre invention et innovation.', 'Oublier les trois capitaux.', 'Ne pas comparer les deux approches.'],
    grille: [
      { critere: 'Schumpeter : entrepreneur et destruction créatrice', points: 2 },
      { critere: 'Grappes d’innovations et cycles', points: 1 },
      { critere: 'Croissance endogène : trois capitaux et externalités', points: 2 },
      { critere: 'Comparaison et rôle de l’État', points: 1.5 },
      { critere: 'Conclusion', points: 0.5 },
    ],
  },
  {
    id: 'qd2',
    chapter: 'financement',
    title: 'Taux nominal, taux réel et inflation',
    prompt: 'Distinguez taux d’intérêt nominal et taux d’intérêt réel. Calculez le taux réel et les sommes remboursées en valeur nominale et en valeur réelle. L’inflation est-elle favorable aux prêteurs ou aux emprunteurs ?',
    context: 'Une banque prête 20 000 € à une entreprise pendant un an, au taux de 5 %. L’indice des prix à la consommation augmente de 3 % sur l’année.',
    minutes: 15,
    model: `**1. Définitions.** Le **taux d’intérêt nominal** est le taux inscrit dans le contrat. Le **taux d’intérêt réel** mesure le coût réel de l’emprunt (ou le rendement réel du prêt) une fois **déduite l’inflation** : taux réel ≈ taux nominal − taux d’inflation. Au moment du prêt, l’inflation future est inconnue : on raisonne sur l’**inflation anticipée**, et le taux réel peut même être négatif.

**2. Calculs.**

::formula
Taux réel ≈ 5 % − 3 % = 2 % (calcul exact : 1,05 ÷ 1,03 − 1 ≈ 1,94 %)
Somme remboursée en valeur nominale = 20 000 × 1,05 = 21 000 €
Somme remboursée en valeur réelle ≈ 20 000 × 1,02 = 20 400 € (calcul exact : 21 000 ÷ 1,03 ≈ 20 388 €)

**3. Qui gagne, qui perd ?** La banque reçoit 1 000 € d’intérêts, mais en pouvoir d’achat elle ne gagne qu’environ 400 €. L’**inflation** réduit la **valeur réelle des dettes** : elle est **favorable aux emprunteurs** et **défavorable aux prêteurs**, surtout si elle est plus forte que prévu. Il faut donc raisonner en taux réel pour estimer le vrai coût d’un crédit. Enfin, le **taux directeur** fixé par la **BCE** influence l’ensemble des taux nominaux proposés par les banques.`,
    notions: ['taux-reel', 'taux-interet'],
    keywords: kw('taux nominal|nominal', 'taux réel|reel', 'inflation', '2 %|2%', '21 000|21000', '20 400|20400|20 388|20388', 'pouvoir d’achat|pouvoir d achat', 'anticip', 'emprunteur|emprunteurs', 'prêteur|prêteurs'),
    mecanismes: ['Taux réel ≈ taux nominal − inflation.', 'Inflation → valeur réelle de la dette ↓ → avantage pour l’emprunteur.'],
    exemples: ['Prêt de 20 000 € à 5 % avec 3 % d’inflation.', 'Document du dossier : 100 € à 4 % avec 2 % d’inflation → pouvoir d’achat de 102 €.'],
    oublis: ['Ajouter l’inflation au lieu de la retrancher.', 'Oublier que l’inflation future est inconnue à la signature.', 'Se tromper de bénéficiaire (l’emprunteur).'],
    grille: [
      { critere: 'Définitions nominal / réel', points: 1.5 },
      { critere: 'Taux réel calculé (≈ 2 %)', points: 1 },
      { critere: 'Sommes remboursées (21 000 € et ≈ 20 400 €)', points: 1.5 },
      { critere: 'Inflation favorable aux emprunteurs, justifiée', points: 1.5 },
      { critere: 'Mention de l’inflation anticipée', points: 0.5 },
    ],
  },
  {
    id: 'qd3',
    chapter: 'crises',
    title: 'Comparer 1929 et 2008',
    prompt: 'Comparez les crises de 1929 et de 2008. Comment expliquer la reprise économique plus rapide après 2008 ?',
    minutes: 25,
    model: `**Introduction.** Les crises de 1929 et de 2008 sont les deux plus graves crises financières du XXe et du XXIe siècle. Elles se ressemblent dans leurs mécanismes, mais pas dans leur profondeur.

**1. Des mécanismes communs.** Dans les deux cas, une **bulle** se forme grâce au **crédit** : bulle boursière dans les années 1920 (achats d’actions à crédit, Dow Jones + 250 %), bulle **immobilière** dans les années 2000 (crédits **subprimes**, titrisation). L’éclatement provoque un **krach**, des **faillites bancaires** (paniques de 1930-1933 ; Lehman Brothers en 2008), une **contraction du crédit**, puis une **crise économique mondiale**.

**2. Une crise de 2008 moins profonde et plus courte.** La production industrielle mondiale baisse d’environ **39 %** en trois ans après 1929, contre environ **12 %** en une dizaine de mois après 2008. Le commerce mondial recule d’environ 31 % contre 20 %. Après 1929, les prix baissent fortement (**déflation**) et le chômage américain atteint **25 %** ; après 2008, la baisse des prix est passagère et le chômage plafonne autour de **10 %**.

**3. Pourquoi une reprise plus rapide après 2008 ?** Les pouvoirs publics ont tiré les **leçons de 1929** :
- les **banques centrales** baissent leurs taux et prêtent massivement ;
- les États **sauvent et recapitalisent les banques** (700 milliards de dollars aux États-Unis) pour éviter l’effet domino ;
- des **plans de relance** keynésiens soutiennent la demande (plus de 800 Md$ aux États-Unis, 200 Md€ en Europe) ;
- la réponse est **coordonnée** (G20 de Washington, novembre 2008) et la spirale de la **déflation** est évitée.

**Conclusion.** La reprise a été plus rapide, mais coûteuse (hausse de 80 % des déficits publics dans l’OCDE) et inégale : la zone euro n’a retrouvé son niveau de 2007 que vers 2015.`,
    notions: ['comparaison-1929-2008', 'crise-1929', 'subprimes', 'relance-budgetaire'],
    keywords: kw('1929', '2008', 'bulle', 'crédit', 'krach', 'faillites|faillite', 'déflation', 'chômage', 'banques centrales|banque centrale', 'relance', 'sauvetage|recapitalis', 'G20|coordination'),
    mecanismes: ['Crédit → bulle → krach → faillites → contraction du crédit → crise économique.', 'Réponse de 2008 : taux bas, sauvetages, relance → crédit et demande soutenus → pas de déflation.'],
    exemples: ['Production industrielle : − 39 % contre − 12 %.', 'Chômage américain : 25 % contre 10 %.', 'Plan de sauvetage de 700 Md$ ; plans de relance de 2008.'],
    oublis: ['Comparer sans chiffrer.', 'Oublier les points communs.', 'Oublier la nuance de la zone euro ou le coût pour les finances publiques.'],
    grille: [
      { critere: 'Points communs (bulle, crédit, krach, faillites)', points: 1.5 },
      { critere: 'Différences chiffrées (profondeur, durée, prix, chômage)', points: 2 },
      { critere: 'Explication de la reprise plus rapide (au moins trois leviers)', points: 2.5 },
      { critere: 'Nuance et conclusion', points: 1 },
    ],
  },

  // ——— Sujet E ———
  {
    id: 'qe1',
    chapter: 'histoire',
    title: 'Marx face aux néoclassiques',
    prompt: 'Présentez l’analyse de Karl Marx. En quoi s’oppose-t-elle à celle des économistes néoclassiques ?',
    minutes: 20,
    model: `**Introduction.** Au XIXe siècle, deux analyses du capitalisme s’opposent : celle de Karl Marx, qui en fait une critique radicale, et celle des néoclassiques, qui y voient un système capable d’atteindre l’équilibre.

**1. Marx : un capitalisme fondé sur l’exploitation.** Marx (1818-1883) reprend la **valeur-travail** des classiques : seul le travail crée de la valeur. Or l’ouvrier ne reçoit qu’un salaire de subsistance : s’il produit 100 € de valeur par jour et reçoit 30 €, les 70 € restants forment la **plus-value**, accaparée par le capitaliste. C’est l’**exploitation**, source du profit. L’histoire est celle de la **lutte des classes** entre **bourgeoisie** et **prolétariat**. Avec la mécanisation, la **baisse tendancielle du taux de profit** rend le capitalisme instable et sujet aux crises.

**2. Les néoclassiques : rationalité et équilibre.** Avec la révolution marginaliste (fin du XIXe siècle), les néoclassiques fondent la valeur sur l’**utilité marginale**, la satisfaction de la dernière unité consommée. L’**homo economicus** est rationnel et maximise son utilité en raisonnant **à la marge**. Si les prix sont flexibles, la rencontre de l’offre et de la demande conduit à un **équilibre général** : plein emploi et absence de gaspillage.

**3. Une opposition terme à terme.** Valeur-**travail** contre valeur-**utilité** ; conflit de classes contre harmonie des intérêts ; crises inévitables contre équilibre ; salaire de subsistance imposé contre salaire fixé par le marché.

**Conclusion.** Marx voit dans le capitalisme un système instable condamné par ses contradictions ; les néoclassiques, un système qui s’équilibre si on le laisse fonctionner. Keynes contestera à son tour l’optimisme néoclassique au XXe siècle.`,
    notions: ['marx', 'neoclassiques'],
    keywords: kw('valeur-travail|valeur travail', 'plus-value|plus value', 'exploitation', 'lutte des classes', 'bourgeoisie', 'prolétariat', 'taux de profit', 'utilité marginale', 'homo economicus', 'rationnel|rationalité', 'équilibre général', 'marge|marginal'),
    mecanismes: ['Plus-value = valeur créée − salaire (100 − 30 = 70 €).', 'Mécanisation → part du travail ↓ → taux de profit ↓ → crises.', 'Calcul à la marge + prix flexibles → équilibre général.'],
    exemples: ['L’ouvrier qui produit 100 € et reçoit 30 €.', 'Le troisième café (calcul à la marge).'],
    oublis: ['Confondre plus-value marxiste et plus-value boursière.', 'Oublier l’opposition valeur-travail / valeur-utilité.', 'Ne pas construire de comparaison explicite.'],
    grille: [
      { critere: 'Marx : valeur-travail, plus-value, exploitation', points: 2 },
      { critere: 'Lutte des classes et baisse du taux de profit', points: 1 },
      { critere: 'Néoclassiques : homo economicus, utilité marginale, équilibre', points: 2 },
      { critere: 'Opposition explicite et conclusion', points: 2 },
    ],
  },
  {
    id: 'qe2',
    chapter: 'financement',
    title: 'Déficit budgétaire, relance et effet d’éviction',
    prompt: 'Comment l’État finance-t-il son déficit budgétaire ? Présentez la logique d’une politique de relance budgétaire et le risque d’effet d’éviction.',
    context: 'Projet de loi de finances 2023 : 345,1 milliards d’euros de recettes, 500,2 milliards d’euros de dépenses, solde des budgets annexes de − 3,4 milliards d’euros.',
    minutes: 20,
    model: `**Introduction.** En 2023, le projet de loi de finances prévoit 345,1 Md€ de recettes pour 500,2 Md€ de dépenses : l’État est en déficit. Comment le finance-t-il, et ce déficit peut-il relancer l’économie ?

**1. Le solde budgétaire et son financement.** Solde budgétaire = recettes − dépenses : 345,1 − 500,2 − 3,4 = **− 158,5 Md€**, soit **− 5,7 % du PIB**. C’est un **déficit**, comme chaque année depuis la fin des années 1970. Les recettes sont surtout fiscales (TVA 28 %, impôt sur le revenu 25 %, impôt sur les sociétés 16 %). Pour financer le déficit, l’État **emprunte** en **émettant des obligations** sur les marchés financiers ; l’accumulation des déficits forme la **dette publique**.

**2. La politique de relance.** Inspirée de **Keynes**, elle consiste à **augmenter les dépenses publiques** (investissements, prestations) ou à **baisser les impôts** pour stimuler la **demande globale**, donc la **production** et l’**emploi**. Pour être efficace, elle doit être financée par le **déficit**. En 2008, les plans de relance (800 Md$ aux États-Unis, 200 Md€ en Europe) ont apporté environ + 0,75 point de PIB à la zone euro en 2009. Si la relance réussit, la croissance augmente les recettes et réduit les dépenses liées au chômage : le solde s’améliore à moyen terme.

**3. Le risque d’effet d’éviction.** Selon l’analyse néoclassique, l’**emprunt public** concurrence les entreprises sur le marché des obligations : la demande de fonds prêtables augmente, les **taux d’intérêt montent** (de 8 % à 12 % dans le dossier) et l’**investissement privé recule**, surtout celui des PME. L’effet net de la relance peut être nul. La **banque centrale** peut limiter l’éviction en augmentant l’offre de monnaie pour stabiliser les taux.

**Conclusion.** Le déficit est à la fois un outil de relance et un risque : son efficacité dépend du contexte et de la politique monétaire.`,
    notions: ['budget-etat', 'relance-budgetaire', 'effet-eviction'],
    keywords: kw('solde budgétaire', 'déficit', '158,5|158.5', 'obligations', 'emprunt|emprunte', 'dette publique', 'relance', 'demande globale|demande', 'Keynes|keynésien', 'éviction', 'taux d’intérêt|taux d interet|taux', 'banque centrale'),
    mecanismes: ['Déficit → émission d’obligations → dette publique.', 'Relance : dépenses ↑ ou impôts ↓ → demande ↑ → production ↑ → chômage ↓.', 'Éviction : emprunt public → taux ↑ → investissement privé ↓.'],
    exemples: ['PLF 2023 : − 158,5 Md€ (− 5,7 % du PIB).', 'Plans de relance de 2008.', 'Graphique de l’éviction : 8 % → 12 %.'],
    oublis: ['Ne pas calculer le solde.', 'Oublier que la relance doit être financée par le déficit.', 'Présenter l’effet d’éviction sans le mécanisme des taux.'],
    grille: [
      { critere: 'Calcul et interprétation du solde budgétaire', points: 1.5 },
      { critere: 'Financement par émission d’obligations, dette publique', points: 1 },
      { critere: 'Logique de la relance (keynésienne) et exemple 2008', points: 1.5 },
      { critere: 'Mécanisme de l’effet d’éviction', points: 1.5 },
      { critere: 'Rôle de la banque centrale ou nuance finale', points: 0.5 },
    ],
  },
  {
    id: 'qe3',
    chapter: 'crises',
    title: 'La transmission à l’économie réelle',
    prompt: 'Par quels mécanismes une crise financière se transmet-elle à l’économie réelle ?',
    minutes: 25,
    model: `**Introduction.** Une crise financière naît dans le système financier (krach, faillites bancaires), mais elle se propage souvent à l’économie réelle : production, emploi, consommation. Le dossier identifie trois canaux.

**1. La contraction du crédit (credit crunch).** Les banques fragilisées manquent de **liquidités** et de **fonds propres** : elles **prêtent moins**, et plus **cher** (primes de risque). Les **PME** sont touchées en premier. Sans crédit, les ménages réduisent leurs dépenses et les entreprises reportent leurs investissements, voire font faillite. Aux États-Unis, le flux de crédits à la consommation passe d’environ + 120 Md$ (janvier 2008) à environ − 220 Md$ (mai 2009).

**2. Les effets de richesse négatifs et l’épargne de précaution.** La chute des actifs réduit le **patrimoine** des ménages (environ − 10 % aux États-Unis, 1 500 Md$) : ils **épargnent** pour compenser. Ménages et entreprises constituent aussi une **épargne de précaution**. Contrairement à l’analyse néoclassique, cette épargne ne finance pas l’investissement : elle **freine la demande** (Keynes).

**3. La baisse du prix du collatéral et la déflation par la dette.** Quand le prix des actifs baisse, la valeur des **garanties** (collatéral) diminue : les emprunteurs doivent **vendre en urgence**, ce qui fait encore baisser les prix ; le **poids des dettes** augmente et les faillites se propagent. Si les prix baissent durablement (**déflation**), les agents reportent achats et investissements : c’est la spirale de **déflation par la dette** décrite par Fisher.

**Conclusion.** Ces canaux se renforcent : baisse de la consommation et de l’investissement, faillites, chômage. C’est pourquoi les États interviennent rapidement (sauvetages, relance) et régulent le système financier.`,
    notions: ['credit-crunch', 'deflation-dette', 'panique-bancaire'],
    keywords: kw('contraction du crédit|credit crunch', 'liquidités|liquidité', 'fonds propres', 'PME', 'effet de richesse', 'patrimoine', 'épargne de précaution', 'demande', 'collatéral|garantie|garanties', 'ventes forcées|vendre en urgence', 'déflation', 'Fisher'),
    mecanismes: ['Banques fragilisées → moins de crédit, plus cher → consommation et investissement ↓.', 'Patrimoine ↓ → épargne ↑ → demande ↓.', 'Prix des actifs ↓ → collatéral ↓ → ventes forcées → prix ↓ → dette réelle ↑.'],
    exemples: ['Crédits à la consommation américains : + 120 Md$ → − 220 Md$.', 'Patrimoine des ménages américains : − 10 %, soit 1 500 Md$.'],
    oublis: ['Ne présenter qu’un seul canal.', 'Oublier pourquoi l’épargne ne relance pas l’investissement.', 'Oublier la déflation par la dette.'],
    grille: [
      { critere: 'Contraction du crédit expliquée et illustrée', points: 2 },
      { critere: 'Effets de richesse et épargne de précaution', points: 2 },
      { critere: 'Collatéral, ventes forcées et déflation', points: 2 },
      { critere: 'Conclusion reliant les canaux', points: 1 },
    ],
  },

  // ——— Sujet F ———
  {
    id: 'qf1',
    chapter: 'histoire',
    title: 'Le marché peut-il assurer le plein emploi ?',
    prompt: 'Keynes et les néoclassiques : le marché peut-il assurer seul le plein emploi ?',
    minutes: 20,
    model: `**Introduction.** Le marché peut-il assurer seul le plein emploi ? Les néoclassiques répondent oui, si les prix sont flexibles ; Keynes répond non, à partir de l’expérience de la crise de 1929.

**1. L’optimisme néoclassique.** L’**homo economicus** rationnel fait un **calcul à la marge**. Sur chaque marché, y compris celui du travail, les prix et les salaires **flexibles** ajustent l’offre et la demande : c’est l’**équilibre général**. Le chômage ne peut être que passager : si les salaires baissent, les entreprises embauchent. L’État n’a donc pas à intervenir.

**2. La critique de Keynes.** Pour Keynes (Théorie générale, 1936), les entreprises produisent et embauchent en fonction de la **demande effective** qu’elles anticipent. Si la demande (consommation + investissement) est insuffisante, l’économie peut rester dans un **équilibre de sous-emploi** : un chômage de masse durable, sans correction spontanée.

**3. Les conséquences pour l’État.** Keynes justifie une **politique de relance** : dépenses publiques et grands travaux financés par le **déficit**. Grâce au **multiplicateur**, la dépense publique augmente les revenus, la consommation, la production et l’emploi. La Grande Dépression (chômage de 25 % aux États-Unis en 1933) et les plans de relance de 2008 illustrent cette logique.

**Conclusion.** Pour les néoclassiques, le marché suffit ; pour Keynes, il faut parfois l’aider. Hayek, de son côté, rejettera la relance au nom des prix-signaux.`,
    notions: ['keynes', 'neoclassiques', 'hayek'],
    keywords: kw('homo economicus', 'flexibles|flexibilité', 'équilibre général', 'plein emploi', 'demande effective', 'sous-emploi', 'chômage', 'relance', 'déficit', 'multiplicateur', '1929'),
    mecanismes: ['Néoclassiques : prix et salaires flexibles → équilibre → plein emploi.', 'Keynes : demande insuffisante → production et emploi bas → sous-emploi durable.', 'Multiplicateur : dépense publique → revenus → consommation → emploi.'],
    exemples: ['Grande Dépression : 25 % de chômage aux États-Unis.', 'Plans de relance de 2008.'],
    oublis: ['Ne pas définir la demande effective.', 'Oublier le multiplicateur.', 'Ne pas prendre position par rapport à la question.'],
    grille: [
      { critere: 'Thèse néoclassique (prix flexibles, équilibre)', points: 2 },
      { critere: 'Demande effective et équilibre de sous-emploi', points: 2 },
      { critere: 'Politique de relance et multiplicateur', points: 1.5 },
      { critere: 'Illustration historique et conclusion', points: 1.5 },
    ],
  },
  {
    id: 'qf2',
    chapter: 'financement',
    title: 'Actions, obligations et Bourse',
    prompt: 'Présentez les actions et les obligations, puis expliquez le rôle de la Bourse (marché primaire et marché secondaire) dans le financement des entreprises. Toutes les entreprises ont-elles le même accès aux marchés financiers ?',
    minutes: 20,
    model: `**Introduction.** Pour financer leurs investissements, les entreprises peuvent émettre des titres sur les marchés financiers : c’est le financement direct. Deux titres dominent : l’action et l’obligation.

**1. Deux titres de nature différente.** L’**action** est un **titre de propriété** : l’actionnaire possède une part du **capital** et reçoit un **dividende** variable, qui dépend des bénéfices ; le risque est élevé, car le cours peut chuter. L’**obligation** est un **titre de créance** : l’obligataire **prête** à l’entreprise (ou à l’État), reçoit un **intérêt** fixé à l’avance et est **remboursé à l’échéance** ; le risque est plus faible (risque de défaut).

**2. Le rôle de la Bourse.** Sur le **marché primaire**, les titres sont **émis** pour la première fois : l’argent va à l’entreprise, qui se finance directement. Sur le **marché secondaire**, les investisseurs **échangent** des titres existants : l’entreprise ne reçoit rien, mais ce marché rend les titres **liquides**, ce qui incite les épargnants à acheter sur le marché primaire. La première Bourse d’actions apparaît à Amsterdam en 1611.

**3. Un accès inégal.** Les marchés permettent de lever de gros montants et de dépendre moins des banques, mais toutes les entreprises n’y ont pas accès : en 2017, les **PME** ne tirent que **7 %** de leurs financements des marchés (**83 %** du crédit bancaire), contre **73 %** pour les **grandes entreprises**.

**Conclusion.** Actions et obligations sont les instruments du financement direct, mais le crédit bancaire (financement indirect) reste essentiel pour les PME.`,
    notions: ['actions-obligations', 'bourse', 'financement-externe'],
    keywords: kw('titre de propriété', 'titre de créance', 'dividende|dividendes', 'intérêt|intérêts', 'risque', 'marché primaire', 'marché secondaire', 'liquidité|liquides', 'émission|émis', 'PME', 'grandes entreprises', 'financement direct'),
    mecanismes: ['Marché primaire : émission → argent pour l’entreprise.', 'Marché secondaire : échange → liquidité → attractivité du primaire.'],
    exemples: ['PME : 7 % de marchés, 83 % de crédit ; grandes entreprises : 73 % de marchés.', 'Bourse d’Amsterdam (1611).'],
    oublis: ['Dire que le marché secondaire finance l’entreprise.', 'Oublier la nature juridique des titres.', 'Ne pas répondre à la question de l’accès inégal.'],
    grille: [
      { critere: 'Action : titre de propriété, dividende, risque', points: 1.5 },
      { critere: 'Obligation : titre de créance, intérêt, remboursement', points: 1.5 },
      { critere: 'Marchés primaire et secondaire distingués', points: 1.5 },
      { critere: 'Accès inégal chiffré (PME / grandes entreprises)', points: 1.5 },
    ],
  },
  {
    id: 'qf3',
    chapter: 'crises',
    title: 'Pourquoi et comment réguler la finance ?',
    prompt: 'Pourquoi et comment réguler le système bancaire et financier ?',
    minutes: 25,
    model: `**Introduction.** Les crises financières coûtent cher : chômage, récession, explosion des dettes publiques. La régulation financière vise à assurer la stabilité du système financier.

**1. Pourquoi réguler ?** D’abord à cause du **coût des crises** : en trois ans, la crise de 2008 a provoqué 13 millions de chômeurs dans l’OCDE et une hausse moyenne de 80 % des déficits publics ; Reinhart et Rogoff montrent que les crises bancaires entraînent presque toujours une explosion des dettes publiques. Ensuite à cause de deux dangers : le **risque systémique** (la faillite d’une banque se propage à tout le système) et l’**aléa moral** : les banques « **too big to fail** » prennent trop de risques, car elles savent que l’État les sauvera. Les crises reposent aussi sur des **asymétries d’information**.

**2. Les règles microprudentielles.** Elles visent **chaque banque** : détenir assez de **fonds propres** pour absorber les pertes. Le **ratio de solvabilité** (fonds propres ÷ actifs pondérés par les risques) est imposé par le Comité de Bâle : **Bâle I** (1988), **Bâle II** (2004, 8 %), **Bâle III** (2010), qui relève les exigences et crée un **coussin contracyclique**.

**3. Les règles macroprudentielles et l’Union bancaire.** Elles visent **l’ensemble du système** : supervision par les banques centrales. En Europe, l’**Union bancaire** repose sur le **MSU** (la BCE supervise les grandes banques depuis fin 2014), le **MRU** (résolution des faillites en limitant le coût pour les contribuables) et le **FRU** (55 Md€ financés par les banques).

**4. Des limites.** La **finance parallèle** reste peu réglementée, le **lobbying** du secteur financier est puissant et certaines **innovations** cherchent à contourner les règles : la régulation évolue par **cycles** entre laisser-faire et contrôle.

**Conclusion.** La régulation a renforcé la solidité des banques (ratio passé d’environ 7 % à 12,5 % entre 2011 et 2018), mais le risque systémique n’a pas disparu.`,
    notions: ['risque-systemique', 'regulation-bale', 'union-bancaire'],
    keywords: kw('stabilité', 'risque systémique|systémique', 'aléa moral', 'too big to fail', 'fonds propres', 'ratio de solvabilité|solvabilité', 'Bâle|Bale', 'microprudentiel|microprudentielles|micro', 'macroprudentiel|macroprudentielles|macro', 'MSU|surveillance unique', 'MRU|résolution unique', 'lobbying'),
    mecanismes: ['Garantie implicite de l’État → aléa moral → prise de risque excessive.', 'Fonds propres plus élevés → meilleure absorption des pertes.', 'MSU (prévenir) → MRU et FRU (gérer les faillites sans les contribuables).'],
    exemples: ['Crise de 2008 : 13 millions de chômeurs, + 80 % de déficits (OCDE).', 'Ratio de solvabilité : 0,4 M€ ÷ 5 M€ = 8 %.', 'Faillite de Lehman Brothers et aléa moral.'],
    oublis: ['Oublier de justifier la régulation (pourquoi).', 'Confondre micro et macroprudentiel.', 'Oublier les limites de la régulation.'],
    grille: [
      { critere: 'Justifications : coût des crises, risque systémique, aléa moral', points: 2 },
      { critere: 'Règles microprudentielles (fonds propres, Bâle)', points: 1.5 },
      { critere: 'Règles macroprudentielles et Union bancaire', points: 2 },
      { critere: 'Limites et conclusion', points: 1.5 },
    ],
  },
];

export const examQuestionById: Record<string, ExamQuestion> = Object.fromEntries(examQuestions.map((x) => [x.id, x]));

export const sujets: Sujet[] = [
  { id: 'sujet-a', title: 'Sujet A', focus: 'Les grands auteurs, le financement des entreprises, la crise de 1929', questions: ['qa1', 'qa2', 'qa3'] },
  { id: 'sujet-b', title: 'Sujet B', focus: 'Smith, Keynes et Hayek, les fonds prêtables, la titrisation', questions: ['qb1', 'qb2', 'qb3'] },
  { id: 'sujet-c', title: 'Sujet C', focus: 'Les sources de la richesse, un cas de revenu disponible, les bulles', questions: ['qc1', 'qc2', 'qc3'] },
  { id: 'sujet-d', title: 'Sujet D', focus: 'Innovation et croissance, taux réel, 1929 contre 2008', questions: ['qd1', 'qd2', 'qd3'] },
  { id: 'sujet-e', title: 'Sujet E', focus: 'Marx et les néoclassiques, déficit et relance, transmission des crises', questions: ['qe1', 'qe2', 'qe3'] },
  { id: 'sujet-f', title: 'Sujet F', focus: 'Plein emploi, actions et Bourse, régulation financière', questions: ['qf1', 'qf2', 'qf3'] },
];

export const sujetById: Record<string, Sujet> = Object.fromEntries(sujets.map((s) => [s.id, s]));
