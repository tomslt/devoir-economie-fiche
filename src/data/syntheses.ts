import type { ChapterId, Synthese } from './types';

export const syntheses: Synthese[] = [
  {
    id: 'chronologie',
    chapter: 'histoire',
    title: 'Frise chronologique des courants',
    summary: 'Les dix courants et auteurs du cours, dans l’ordre, avec leur idée centrale.',
    body: `::figure timeline

**Trois grandes périodes** pour structurer une copie :
1. **XVIe-XVIIIe siècle, la naissance de l’économie moderne** : mercantilistes, physiocrates, puis Adam Smith et l’école classique.
2. **XIXe siècle, approfondissements et ruptures** : Ricardo et le libre-échange, la critique de Marx, la révolution marginaliste des néoclassiques.
3. **XXe siècle, le débat sur l’État et la croissance** : Keynes contre Hayek, Schumpeter et l’innovation, la croissance endogène.`,
  },
  {
    id: 'etat-marche',
    chapter: 'histoire',
    title: 'Comparer les auteurs : l’État et le marché',
    summary: 'Qui fait confiance au marché, qui veut l’intervention de l’État, et pourquoi.',
    body: `::table
Courant ou auteur | Source de la richesse ou moteur | Vision du marché | Rôle de l’État
Mercantilistes (XVIe-XVIIe) | Métaux précieux, excédent commercial | Encadré par l’État | Fort : protectionnisme, soutien aux manufactures
Physiocrates, Quesnay (XVIIIe) | La terre, l’agriculture | Ordre naturel | Faible : « laissez faire, laissez passer »
Adam Smith (1723-1790) | Le travail et sa division | S’autorégule (main invisible) | Limité
David Ricardo (1772-1823) | Spécialisation et échange | Libre-échange, jeu à somme positive | Ouvrir les frontières
Karl Marx (1818-1883) | Le travail, exploité (plus-value) | Instable, source d’exploitation et de crises | Critique radicale du capitalisme
Néoclassiques (fin XIXe) | Utilité, choix rationnels | Équilibre général si les prix sont flexibles | Minimal
Hayek (1899-1992) | Ordre spontané, prix-signaux | Supérieur à toute planification | Anti-interventionniste : l’intervention fausse les prix
Keynes (1883-1946) | Demande effective | Peut rester bloqué en sous-emploi | Fort en crise : relance, déficit volontaire
Schumpeter (1883-1950) | Innovation, entrepreneur | Dynamique, par cycles et destruction créatrice | Le moteur est l’entrepreneur, pas l’État
Croissance endogène (fin XXe) | Capital humain, technologique, public | Sous-investit dans ce qui crée des externalités | Justifié : éducation, recherche, infrastructures

**Les grandes oppositions à retenir**
- **Libéraux** (physiocrates, Smith, Ricardo, néoclassiques, Hayek) contre **interventionnistes** (mercantilistes, Keynes, croissance endogène), et **critique radicale** (Marx).
- **Valeur-travail** (Smith, Ricardo, Marx) contre **valeur-utilité** (néoclassiques).
- **Marché autorégulateur** (Smith, néoclassiques, Hayek) contre **marché défaillant** (Keynes : sous-emploi ; Marx : crises).
- **Commerce à somme nulle** (mercantilistes) contre **commerce à somme positive** (Ricardo).
- **Keynes contre Hayek** : relancer par l’État ou laisser le marché corriger ses erreurs.`,
  },
  {
    id: 'plan-auteurs',
    chapter: 'histoire',
    title: 'Réussir la question sur les grands auteurs',
    summary: 'Un plan prêt à l’emploi pour une question transversale, et la méthode pour présenter un auteur.',
    body: `**Pour présenter un auteur, cinq éléments dans l’ordre** :
1. Nom, période et courant.
2. Idée principale en une phrase.
3. Deux ou trois concepts clés, chacun défini.
4. Le mécanisme, sous forme d’enchaînement logique.
5. Un exemple, et une comparaison avec un autre auteur.

**Plan type pour « Présentez les grandes théories et les principaux auteurs de la pensée économique »**

**Introduction** : la pensée économique cherche à expliquer d’où vient la richesse et comment elle est produite et répartie. Problématique : selon les époques, quelle place les auteurs donnent-ils au marché et à l’État ?

**I. Les précurseurs et les classiques : la naissance de l’économie (XVIe-XVIIIe siècle)**
- Mercantilistes : la richesse, c’est l’or ; l’État protège et exporte.
- Physiocrates : la richesse vient de la terre ; « laissez faire, laissez passer ».
- Adam Smith : main invisible, division du travail, valeur-travail.
- David Ricardo : avantages comparatifs et libre-échange.

**II. Critiques et approfondissements du XIXe siècle**
- Karl Marx : plus-value, exploitation, lutte des classes.
- Les néoclassiques : homo economicus, utilité marginale, équilibre général.

**III. Le XXe siècle : le rôle de l’État et les moteurs de la croissance**
- Keynes : demande effective, sous-emploi, relance ; contre Hayek : ordre spontané et critique de l’intervention.
- Schumpeter : innovation et destruction créatrice.
- La croissance endogène : capital humain, technologique et public.

**Conclusion** : le débat entre marché et État traverse toute l’histoire de la pensée et ressurgit à chaque crise (1929 et le New Deal ; 2008 et les plans de relance).

::note complement
Si le temps manque, privilégie la largeur (tous les auteurs en deux lignes chacun) plutôt que trois auteurs très détaillés : la consigne porte sur « les grands auteurs ».`,
  },
  {
    id: 'formules',
    chapter: 'financement',
    title: 'Toutes les formules à connaître',
    summary: 'Les formules du cours réunies sur une page, avec un exemple chiffré pour chacune.',
    body: `**Ménages**

::formula
Revenu disponible = revenus primaires + revenus de transfert − prélèvements obligatoires
Épargne = revenu disponible − consommation
Taux d’épargne = (épargne ÷ revenu disponible) × 100
Capacité (+) ou besoin (−) de financement = épargne − investissement

Exemple : 27 000 € de revenu disponible, 60 % consommés → épargne de 10 800 € (40 %) ; avec 6 000 € d’investissement, capacité de 4 800 €.

**Entreprises**

::formula
Chiffre d’affaires = quantité vendue × prix
Valeur ajoutée = chiffre d’affaires − consommations intermédiaires
EBE = valeur ajoutée − rémunération des salariés − impôts sur la production
Bénéfice conservé = EBE − intérêts − dividendes − impôt sur les sociétés − amortissements
Autofinancement = amortissements + bénéfice conservé

Exemple (Najma) : CA 1 000 000 € → VA 600 000 € → EBE 200 000 € → bénéfice conservé 85 000 € → autofinancement 125 000 €.

**Taux d’intérêt et inflation**

::formula
Intérêts (sur un an) = capital × taux
Somme remboursée = capital × (1 + taux)
Taux réel ≈ taux nominal − taux d’inflation
Prix en fin d’année = prix initial × (1 + taux d’inflation)

Exemple : 10 000 € à 8 % avec 3 % d’inflation → 10 800 € remboursés, taux réel ≈ 5 %.

**État**

::formula
Solde budgétaire = recettes − dépenses
Déficit en % du PIB = (solde ÷ PIB) × 100

Exemple : PLF 2023, 345,1 − 500,2 − 3,4 = − 158,5 milliards d’euros, soit − 5,7 % du PIB.

**Indicateurs et crises**

::formula
Taux de variation (%) = ((valeur d’arrivée − valeur de départ) ÷ valeur de départ) × 100
Écart en points de pourcentage = taux final − taux initial
Ratio de solvabilité = fonds propres ÷ actifs pondérés par les risques × 100

Exemples : Dow Jones de 100 à 350 → + 250 % ; chômage de 3 % à 25 % → + 22 points ; 80 M€ de fonds propres pour 850 M€ de crédits → faillite au-delà de 9,4 % d’impayés.

::note complement
Multiplicateur keynésien : k = 1 ÷ (1 − propension marginale à consommer). Formule exacte du taux réel : (1 + nominal) ÷ (1 + inflation) − 1.`,
  },
  {
    id: 'carte-financement',
    chapter: 'financement',
    title: 'La carte du financement de l’économie',
    summary: 'De l’épargne des ménages à l’investissement des entreprises et de l’État : tout le chapitre en un schéma.',
    body: `::figure financement

**Le fil du chapitre, en six étapes** :
1. Les agents n’ont pas les mêmes besoins : les **ménages** sont en **capacité** de financement, les **entreprises** et les **administrations publiques** en **besoin** (épargne < investissement).
2. Une entreprise commence par l’**autofinancement** (financement interne : amortissements + bénéfices conservés).
3. S’il ne suffit pas, elle se tourne vers le **financement externe** : **indirect** (crédit bancaire, intermédiation) ou **direct** (actions et obligations sur les marchés financiers).
4. Sur le **marché primaire**, elle émet des titres ; sur le **marché secondaire**, ils s’échangent, ce qui les rend liquides.
5. Le prix de l’argent est le **taux d’intérêt**, fixé sur le **marché des fonds prêtables** ; il faut raisonner en **taux réel** (corrigé de l’inflation) ; la **BCE** influence l’ensemble des taux par son **taux directeur**.
6. L’**État**, en déficit depuis la fin des années 1970, **émet des obligations** ; en crise, il mène des **politiques de relance**, avec un risque d’**effet d’éviction**.`,
  },
  {
    id: 'indicateurs',
    chapter: 'crises',
    title: 'Lire les indicateurs des crises',
    summary: 'Taux de variation, points de pourcentage, indices base 100 : la méthode pour exploiter les graphiques.',
    body: `**Trois outils de lecture**

::table
Outil | Quand l’utiliser | Exemple du dossier
Taux de variation | Pour une grandeur en valeur (points d’indice, milliards, prix) | Dow Jones de 350 à 50 : (50 − 350) ÷ 350 × 100 ≈ − 85,7 %
Points de pourcentage | Pour comparer deux taux (chômage, croissance du crédit) | Chômage de 3 % à 25 % : + 22 points (et non + 22 %)
Indice base 100 | Pour lire directement une évolution depuis l’année de base | Production industrielle à 70 (base 100 en 1929) : − 30 %

**Méthode pour un graphique** :
1. Lire le titre, l’unité (milliards, %, indice) et la source.
2. Repérer la période étudiée, le pic et le point bas.
3. Chiffrer : taux de variation ou écart en points, avec un signe (+ ou −).
4. Rédiger une phrase complète : « Selon [source], entre [date] et [date], [indicateur] passe de [valeur] à [valeur], soit [variation]. »
5. Interpréter : relier le chiffre à un mécanisme (krach, contraction du crédit, déflation…).

**Ce qu’il faut savoir citer** (valeurs approximatives lues sur les graphiques du dossier) :

::table
Indicateur | Crise de 1929 | Crise de 2008
Bourse (Dow Jones) | + 250 % de 1920 à 1929, puis − 85 % jusqu’en 1932 | environ − 50 % en 2008-2009
Crédit | Crédit privé + 54 % contre PIB + 46 % (1920-1929) | Croissance des crédits aux particuliers de 6 % à 12 % par an (2002-2006)
PIB | PIB réel − 27 % (1929-1933) | PIB réel américain − 4 % (2008-2009)
Chômage (États-Unis) | de 3 % à 25 % (1929-1933) | de 5 % à 10 % (2008-2010)
Prix | déflation d’environ 10 % par an (1931-1933) | légère baisse passagère
Production industrielle mondiale | environ − 30 % (1929-1932) | environ − 14 % (2008-2009)
Commerce mondial | environ − 26 % (1929-1932) | environ − 19 % (2008-2009)

::note complement
Un taux de variation de + 250 % correspond à une multiplication par 3,5 (coefficient multiplicateur = 1 + taux ÷ 100).`,
  },
  {
    id: 'schema-bilan',
    chapter: 'crises',
    title: 'Le chapitre en un schéma',
    summary: 'Les quatre questions du chapitre : caractéristiques, déroulement, transmission et régulation des crises.',
    body: `D’après le schéma bilan du dossier (Magnard) : pour éviter les crises financières, il faut comprendre leurs causes et analyser leurs conséquences sur l’activité économique.

::table
Question | Ce qu’il faut savoir | Fiches
1. Quelles sont les caractéristiques des crises financières ? | Elles débutent dans le secteur financier (faillites, effondrements boursiers) puis se répercutent sur l’économie réelle (faillites en chaîne, chute du PIB, chômage). Deux exemples majeurs : années 1930 et 2008. | Crise économique et financière ; 1929 ; subprimes
2. Comment les crises financières se déroulent-elles ? | Comportements mimétiques et prophéties autoréalisatrices → formation et éclatement de bulles (internet 2001, immobilier 2008). Prise de risques excessive des banques et asymétries d’information → paniques bancaires (1930, 2007-2008). | Bulles ; mimétisme ; panique bancaire
3. Par quels canaux se transmettent-elles à l’économie réelle ? | Effets de richesse négatifs ; baisse du prix du collatéral et ventes forcées ; contraction du crédit → baisse de la consommation et de l’investissement, faillites → ralentissement de l’activité. | Credit crunch ; déflation par la dette
4. Comment réguler le système bancaire et financier ? | Surveiller la solvabilité des banques (fonds propres, ratio de solvabilité) ; supervision par la banque centrale (Union bancaire : MSU, MRU) → prévenir les crises et limiter leurs effets. | Bâle ; Union bancaire ; risque systémique

**Pour aller plus loin**, le dossier recommande deux films : Inside Job (sur la crise de 2008) et Cleveland contre Wall Street (Jean-Stéphane Bron).`,
  },
  {
    id: 'synthese-regulation',
    chapter: 'crises',
    title: 'Synthèse à compléter : la régulation financière',
    summary: 'Le texte à trous du dossier. Essaie de trouver chaque mot avant de le révéler.',
    body: `**La justification de la régulation**

La régulation du système financier est d’abord motivée par le coût élevé des crises financières en termes de contraction de l’activité économique et de hausse du {{chômage}}. Le sauvetage des établissements financiers représente en outre un surcroît important de dépenses pour l’État. Mais l’anticipation de ces sauvetages induit un phénomène d’{{aléa moral}}, incitant les banques, en particulier celles considérées comme « {{too big to fail}} », à augmenter leur prise de risques.

**Les moyens de la régulation**

Les crises financières s’expliquent en partie par des défaillances de marché liées à des {{asymétries d’information}}. C’est, par exemple, l’aléa moral des banques en phase de constitution de {{bulles spéculatives}}. Elles peuvent prendre des risques démesurés pour augmenter leur {{profitabilité}}, car elles anticipent qu’en cas de crise {{systémique}}, elles seront aidées par les États et les banques centrales. Les principaux instruments sont les règles {{microprudentielles}} (ratios de solvabilité) et {{macroprudentielles}} (supervision des banques par les banques centrales).

**Les règles microprudentielles**

Les banques doivent détenir un montant de {{fonds propres}} leur permettant de couvrir leurs pertes en cas de choc. Cela passe depuis les années 1980 par des ratios de {{solvabilité}}, renforcés après 2008. Les fonds propres peuvent être mobilisés librement pour tenir leurs {{engagements}}. Le ratio de solvabilité rapporte les fonds propres aux actifs pondérés par les {{risques}} : plus il est élevé, plus la banque est solide.

**Les règles macroprudentielles**

Une seconde forme de régulation est la {{supervision}} des banques par les banques centrales, qui porte sur le secteur bancaire dans son ensemble. Tous les établissements doivent pouvoir rembourser à tout moment les déposants, car la {{confiance}} dans la sécurité des dépôts est impérative. Après la crise grecque, les dirigeants européens ont créé une {{Union bancaire}}, qui repose sur deux piliers :
- le MSU ({{Mécanisme de surveillance unique}}), en place fin 2014 : la BCE contrôle les plus grands groupes bancaires de la zone euro. Il vise à limiter l’{{aléa moral}} des grandes banques, qui bénéficient tacitement de la {{garantie}} implicite de l’État ;
- le MRU ({{Mécanisme de résolution unique}}) : si une banque rencontre de graves difficultés, il organise son sauvetage pour limiter le coût pour les contribuables et l’économie réelle.

Le risque systémique persiste malgré tout : le secteur financier exerce un puissant lobbying, et certaines innovations financières cherchent justement à contourner la réglementation.`,
  },
];

export const syntheseById: Record<string, Synthese> = Object.fromEntries(syntheses.map((s) => [s.id, s]));

export function synthesesOf(chapter: ChapterId): Synthese[] {
  return syntheses.filter((s) => s.chapter === chapter);
}
