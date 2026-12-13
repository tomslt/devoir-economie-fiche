import type { ExInstance, Exercise } from './types';
import { num, smart } from '../lib/format';
import { pick, randInt } from '../lib/random';

// Exercices chiffrés. Chaque exercice reprend les données du dossier (version « originale »)
// et sait générer des variantes avec de nouvelles données, en gardant exactement la même méthode.

const r2 = (n: number) => Math.round(n * 100) / 100;
const m = (n: number) => `${n < 0 ? '−' : ''}${smart(Math.abs(n), 2)} €`;
const md = (n: number) => `${n < 0 ? '−' : ''}${smart(Math.abs(n), 1)} Md€`;
const mm = (n: number) => `${n < 0 ? '−' : ''}${smart(Math.abs(n), 2)} M€`;
const p = (n: number, d = 2) => `${n < 0 ? '−' : ''}${smart(Math.abs(n), d)} %`;
const sp = (n: number, d = 2) => `${n < 0 ? '− ' : '+ '}${smart(Math.abs(n), d)} %`;
const pts = (n: number, d = 2) => `${n < 0 ? '− ' : '+ '}${smart(Math.abs(n), d)} points`;
const dec = (n: number) => smart(n, 4);
const variation = (a: number, b: number) => ((b - a) / a) * 100;

// ——— 1. Intérêts d’un emprunt ———
function interets(capital: number, taux: number, contexte: string): ExInstance {
  const t = taux / 100;
  const i = r2(capital * t);
  const total = r2(capital + i);
  return {
    statement: `${contexte} Il emprunte **${m(capital)}** pour un an au taux annuel de **${p(taux)}**. Calcule le montant des intérêts, puis la somme totale remboursée au bout d’un an.`,
    data: [
      ['Capital emprunté', m(capital)],
      ['Taux d’intérêt annuel', p(taux)],
      ['Durée', '1 an'],
    ],
    fields: [
      { key: 'i', label: 'Montant des intérêts', unit: '€', expected: i, tolerance: 0.5 },
      { key: 't', label: 'Somme totale remboursée', unit: '€', expected: total, tolerance: 0.5 },
    ],
    steps: [
      { label: 'Convertir le taux en nombre décimal', calc: `${p(taux)} = ${smart(taux, 2)} ÷ 100`, result: dec(t) },
      { label: 'Calculer les intérêts', formula: 'Intérêts = capital × taux', calc: `${num(capital)} × ${dec(t)}`, result: m(i) },
      { label: 'Calculer la somme remboursée', formula: 'Somme remboursée = capital + intérêts', calc: `${num(capital)} + ${smart(i, 2)}`, result: m(total) },
    ],
    conclusion: `Les ${m(i)} d’intérêts sont un **coût** pour l’emprunteur et un **revenu** pour le prêteur, qui renonce à consommer pendant un an et prend le risque de ne pas être remboursé.`,
  };
}

// ——— 2. Inflation et pouvoir d’achat ———
function pouvoirAchat(epargne: number, inflation: number, objet: string): ExInstance {
  const pi = inflation / 100;
  const prix = r2(epargne * (1 + pi));
  const reelle = r2(epargne / (1 + pi));
  const perteExacte = (pi / (1 + pi)) * 100;
  return {
    statement: `Au 1er janvier, tu disposes d’une épargne de **${m(epargne)}**, que tu comptes dépenser en fin d’année pour acheter ${objet} coûtant aujourd’hui ${m(epargne)}. L’INSEE prévoit une inflation de **${p(inflation)}** ; on suppose que son prix suit l’indice des prix à la consommation.`,
    data: [
      ['Épargne au 1er janvier', m(epargne)],
      ['Inflation prévue sur l’année', p(inflation)],
    ],
    fields: [
      { key: 'prix', label: 'Prix prévu en fin d’année', unit: '€', expected: prix, tolerance: 0.5 },
      { key: 'reelle', label: 'Valeur de ton épargne en euros du 1er janvier', unit: '€', expected: reelle, tolerance: 0.6 },
      { key: 'perte', label: 'Baisse du pouvoir d’achat de ton épargne', unit: '%', expected: r2(perteExacte), tolerance: Math.abs(inflation - perteExacte) + 0.06 },
    ],
    steps: [
      { label: 'Prix en fin d’année', formula: 'Prix final = prix initial × (1 + taux d’inflation)', calc: `${num(epargne)} × ${dec(1 + pi)}`, result: m(prix) },
      { label: 'Pouvoir d’achat de l’épargne', formula: 'Valeur réelle = épargne ÷ (1 + taux d’inflation)', calc: `${num(epargne)} ÷ ${dec(1 + pi)}`, result: m(reelle) },
      { label: 'Baisse du pouvoir d’achat', formula: 'Taux de variation = (valeur réelle − épargne) ÷ épargne × 100', calc: `(${smart(reelle, 2)} − ${num(epargne)}) ÷ ${num(epargne)} × 100`, result: `${sp(-perteExacte)}, soit environ − ${smart(inflation, 2)} %` },
    ],
    conclusion: `Ton épargne ne suffit plus : il manque ${m(r2(prix - epargne))}. L’inflation a réduit d’environ ${p(inflation)} le pouvoir d’achat de ton épargne. Pour le préserver, il faudrait la placer à un taux au moins égal à l’inflation.`,
  };
}

// ——— 3. Taux d’intérêt réel ———
function tauxReel(capital: number, nominal: number, inflation: number, preteur: string, emprunteur: string): ExInstance {
  const i = nominal / 100;
  const pi = inflation / 100;
  const reelApprox = r2(nominal - inflation);
  const reelExact = ((1 + i) / (1 + pi) - 1) * 100;
  const sommeNominale = r2(capital * (1 + i));
  const sommeReelleApprox = r2(capital * (1 + reelApprox / 100));
  const sommeReelleExacte = r2(sommeNominale / (1 + pi));
  const negatif = reelApprox < 0;
  return {
    statement: `${preteur} prête **${m(capital)}** à ${emprunteur} pour un an au taux d’intérêt nominal de **${p(nominal)}**. Sur l’année, l’indice des prix à la consommation augmente de **${p(inflation)}**. Complète le tableau : taux d’intérêt réel, somme remboursée en valeur nominale et en valeur réelle.`,
    data: [
      ['Capital prêté', m(capital)],
      ['Taux d’intérêt nominal', p(nominal)],
      ['Inflation (hausse de l’IPC)', p(inflation)],
    ],
    fields: [
      { key: 'reel', label: 'Taux d’intérêt réel', unit: '%', expected: reelApprox, tolerance: Math.abs(reelApprox - reelExact) + 0.05 },
      { key: 'nominale', label: 'Somme remboursée en valeur nominale', unit: '€', expected: sommeNominale, tolerance: 0.5 },
      { key: 'reelle', label: 'Somme remboursée en valeur réelle', unit: '€', expected: sommeReelleApprox, tolerance: Math.abs(sommeReelleApprox - sommeReelleExacte) + 1 },
    ],
    steps: [
      { label: 'Taux d’intérêt réel', formula: 'Taux réel ≈ taux nominal − taux d’inflation', calc: `${smart(nominal, 2)} − ${smart(inflation, 2)}`, result: `${p(reelApprox)} (calcul exact : ${p(r2(reelExact))})` },
      { label: 'Somme remboursée en valeur nominale', formula: 'Capital × (1 + taux nominal)', calc: `${num(capital)} × ${dec(1 + i)}`, result: m(sommeNominale) },
      { label: 'Somme remboursée en valeur réelle', formula: 'Capital × (1 + taux réel)', calc: `${num(capital)} × ${dec(1 + reelApprox / 100)}`, result: `${m(sommeReelleApprox)} (calcul exact : ${smart(sommeNominale, 2)} ÷ ${dec(1 + pi)} = ${m(sommeReelleExacte)})` },
    ],
    conclusion: negatif
      ? `Le taux réel est **négatif** : l’inflation dépasse le taux nominal. Le prêteur est remboursé avec une monnaie qui a perdu plus de valeur que les intérêts ne lui rapportent ; l’emprunteur, lui, y gagne. L’inflation est favorable aux emprunteurs.`
      : `Le prêteur pensait gagner ${p(nominal)} ; en pouvoir d’achat, il ne gagne qu’environ ${p(reelApprox)}. L’inflation réduit la valeur réelle de la dette : elle est **favorable aux emprunteurs** et défavorable aux prêteurs.`,
  };
}

// ——— 4. Revenu disponible et capacité de financement ———
interface Menage {
  nom: string;
  salaire: number;
  pension: number;
  af: number;
  apl: number;
  cotis: number;
  ir: number;
  conso: number;
  invest: number;
  objetInvest: string;
  achat: number;
}

function revenuDisponible(h: Menage): ExInstance {
  const rdM = h.salaire + h.pension + h.af + h.apl - h.cotis - h.ir;
  const rdA = rdM * 12;
  const consommation = r2((rdA * h.conso) / 100);
  const epargne = r2(rdA - consommation);
  const taux = r2((epargne / rdA) * 100);
  const cap = r2(epargne - h.invest);
  const apres = r2(cap - h.achat);
  const revenus: [string, string][] = [['Salaire brut mensuel', m(h.salaire)]];
  if (h.pension > 0) revenus.push(['Pension alimentaire reçue (par mois)', m(h.pension)]);
  revenus.push(['Allocations familiales (par mois)', m(h.af)], ['Aide au logement (par mois)', m(h.apl)]);
  const plus = [h.salaire, h.pension, h.af, h.apl].filter((x) => x > 0).map((x) => num(x)).join(' + ');
  return {
    statement: `${h.nom} perçoit chaque mois les revenus ci-dessous ; ses cotisations sociales salariales s’élèvent à ${m(h.cotis)} et l’État lui prélève un impôt sur le revenu de ${m(h.ir)} par mois. ${h.nom} consomme ${p(h.conso, 0)} de son revenu disponible et consacre ${m(h.invest)} par an à ${h.objetInvest}. Calcule son revenu disponible, son épargne, son taux d’épargne et sa capacité ou son besoin de financement. Que devient sa situation si ${h.nom} achète une voiture d’occasion à ${m(h.achat)} ?`,
    data: [
      ...revenus,
      ['Cotisations sociales salariales (par mois)', m(h.cotis)],
      ['Impôt sur le revenu (par mois)', m(h.ir)],
      ['Part du revenu disponible consommée', p(h.conso, 0)],
      [`Investissement annuel (${h.objetInvest})`, m(h.invest)],
      ['Prix de la voiture', m(h.achat)],
    ],
    fields: [
      { key: 'rdm', label: 'Revenu disponible mensuel', unit: '€', expected: rdM, tolerance: 0.5 },
      { key: 'rda', label: 'Revenu disponible annuel', unit: '€', expected: rdA, tolerance: 0.5 },
      { key: 'ep', label: 'Épargne annuelle', unit: '€', expected: epargne, tolerance: 0.5 },
      { key: 'tx', label: 'Taux d’épargne', unit: '%', expected: taux, tolerance: 0.06 },
      { key: 'cap', label: 'Capacité (+) ou besoin (−) de financement', unit: '€', expected: cap, tolerance: 0.5 },
      { key: 'apres', label: 'Après l’achat de la voiture : capacité (+) ou besoin (−)', unit: '€', expected: apres, tolerance: 0.5 },
    ],
    steps: [
      { label: 'Revenu disponible mensuel', formula: 'Revenus primaires + revenus de transfert − prélèvements obligatoires', calc: `${plus} − ${num(h.cotis)} − ${num(h.ir)}`, result: m(rdM) },
      { label: 'Revenu disponible annuel', calc: `${num(rdM)} × 12`, result: m(rdA) },
      { label: 'Consommation annuelle', calc: `${num(rdA)} × ${dec(h.conso / 100)}`, result: m(consommation) },
      { label: 'Épargne annuelle', formula: 'Épargne = revenu disponible − consommation', calc: `${num(rdA)} − ${smart(consommation, 2)}`, result: m(epargne) },
      { label: 'Taux d’épargne', formula: 'Épargne ÷ revenu disponible × 100', calc: `${smart(epargne, 2)} ÷ ${num(rdA)} × 100`, result: p(taux) },
      { label: 'Capacité ou besoin de financement', formula: 'Épargne − investissement', calc: `${smart(epargne, 2)} − ${num(h.invest)}`, result: cap >= 0 ? `capacité de ${m(cap)}` : `besoin de ${m(-cap)}` },
      { label: 'Après l’achat de la voiture', calc: `${smart(cap, 2)} − ${num(h.achat)}`, result: apres >= 0 ? `capacité de ${m(apres)}` : `besoin de ${m(-apres)}` },
    ],
    conclusion:
      apres < 0
        ? `Avant l’achat, ${h.nom} ${cap >= 0 ? `est en capacité de financement de ${m(cap)}` : `est déjà en besoin de financement de ${m(-cap)}`}. Après l’achat de la voiture, son ménage est en **besoin de financement** de ${m(-apres)} : il doit emprunter cette somme.`
        : `Même après l’achat de la voiture, ${h.nom} reste en **capacité de financement** (${m(apres)}) : son épargne couvre ses dépenses d’investissement et d’équipement.`,
  };
}

// ——— 5. Autofinancement d’une entreprise ———
interface Entreprise {
  nom: string;
  produit: string;
  q: number;
  prix: number;
  ci: number;
  rs: number;
  ip: number;
  interets: number;
  dividendes: number;
  is: number;
  amort: number;
  invest: number;
}

function autofinancement(e: Entreprise): ExInstance {
  const ca = e.q * e.prix;
  const va = ca - e.ci;
  const ebe = va - e.rs - e.ip;
  const benef = ebe - e.interets - e.dividendes - e.is - e.amort;
  const af = e.amort + benef;
  const manque = Math.max(0, e.invest - af);
  return {
    statement: `L’entreprise ${e.nom} a fabriqué ${num(e.q)} ${e.produit} vendus ${m(e.prix)} pièce. Calcule son chiffre d’affaires, sa valeur ajoutée, son excédent brut d’exploitation, son bénéfice conservé puis sa capacité d’autofinancement. Peut-elle financer seule une nouvelle machine à ${m(e.invest)} ?`,
    data: [
      ['Quantité vendue', num(e.q)],
      ['Prix unitaire', m(e.prix)],
      ['Consommations intermédiaires', m(e.ci)],
      ['Rémunération des salariés (salaires + cotisations)', m(e.rs)],
      ['Impôts sur la production', m(e.ip)],
      ['Intérêts versés à la banque', m(e.interets)],
      ['Dividendes versés aux actionnaires', m(e.dividendes)],
      ['Impôt sur les sociétés', m(e.is)],
      ['Amortissements (renouvellement des machines)', m(e.amort)],
      ['Prix de la nouvelle machine', m(e.invest)],
    ],
    fields: [
      { key: 'ca', label: 'Chiffre d’affaires', unit: '€', expected: ca, tolerance: 0.5 },
      { key: 'va', label: 'Valeur ajoutée', unit: '€', expected: va, tolerance: 0.5 },
      { key: 'ebe', label: 'Excédent brut d’exploitation', unit: '€', expected: ebe, tolerance: 0.5 },
      { key: 'bc', label: 'Bénéfice conservé', unit: '€', expected: benef, tolerance: 0.5 },
      { key: 'af', label: 'Autofinancement', unit: '€', expected: af, tolerance: 0.5 },
      { key: 'ext', label: 'Montant à financer de l’extérieur', unit: '€', expected: manque, tolerance: 0.5 },
    ],
    steps: [
      { label: 'Chiffre d’affaires', formula: 'CA = quantité × prix', calc: `${num(e.q)} × ${num(e.prix)}`, result: m(ca) },
      { label: 'Valeur ajoutée', formula: 'VA = CA − consommations intermédiaires', calc: `${num(ca)} − ${num(e.ci)}`, result: m(va) },
      { label: 'Excédent brut d’exploitation', formula: 'EBE = VA − rémunération des salariés − impôts sur la production', calc: `${num(va)} − ${num(e.rs)} − ${num(e.ip)}`, result: m(ebe) },
      { label: 'Bénéfice conservé', formula: 'EBE − intérêts − dividendes − impôt sur les sociétés − amortissements', calc: `${num(ebe)} − ${num(e.interets)} − ${num(e.dividendes)} − ${num(e.is)} − ${num(e.amort)}`, result: m(benef) },
      { label: 'Autofinancement', formula: 'Amortissements + bénéfice conservé', calc: `${num(e.amort)} + ${num(benef)}`, result: m(af) },
      { label: 'Comparaison avec l’investissement', calc: `${num(e.invest)} − ${num(af)}`, result: manque > 0 ? `il manque ${m(manque)}` : 'l’autofinancement suffit' },
    ],
    conclusion:
      manque > 0
        ? `L’autofinancement (${m(af)}) ne couvre que ${p(r2((af / e.invest) * 100), 1)} de l’investissement. ${e.nom} doit trouver ${m(manque)} par un **financement externe** : un emprunt bancaire (financement indirect) ou l’émission d’actions ou d’obligations (financement direct).`
        : `L’autofinancement (${m(af)}) suffit à financer la machine : ${e.nom} peut investir sans emprunter, ce qui préserve son indépendance.`,
  };
}

// ——— 6. Solde budgétaire ———
function soldeBudgetaire(recettes: number, depenses: number, annexes: number, pib: number | null, cadre: string): ExInstance {
  const s1 = r2(recettes - depenses);
  const s = r2(s1 + annexes);
  const fields = [
    { key: 's1', label: 'Recettes − dépenses', unit: 'Md€', expected: s1, tolerance: 0.05 },
    { key: 's', label: 'Solde budgétaire (avec les budgets annexes)', unit: 'Md€', expected: s, tolerance: 0.05 },
  ];
  const steps = [
    { label: 'Recettes − dépenses', formula: 'Solde = recettes − dépenses', calc: `${smart(recettes, 1)} − ${smart(depenses, 1)}`, result: md(s1) },
    { label: 'Prise en compte des budgets annexes et comptes spéciaux', calc: `${smart(s1, 1)} ${annexes < 0 ? '−' : '+'} ${smart(Math.abs(annexes), 1)}`, result: md(s) },
  ];
  const data: [string, string][] = [
    ['Recettes de l’État', md(recettes)],
    ['Dépenses de l’État', md(depenses)],
    ['Solde des budgets annexes et comptes spéciaux', md(annexes)],
  ];
  let pct: number | null = null;
  if (pib !== null) {
    pct = r2((s / pib) * 100);
    data.push(['PIB', md(pib)]);
    fields.push({ key: 'pct', label: 'Solde en % du PIB', unit: '%', expected: pct, tolerance: 0.06 });
    steps.push({ label: 'Solde en pourcentage du PIB', formula: 'Solde ÷ PIB × 100', calc: `${smart(s, 1)} ÷ ${smart(pib, 1)} × 100`, result: p(pct) });
  }
  return {
    statement: `${cadre} Calcule le solde budgétaire de l’État${pib !== null ? ' et exprime-le en pourcentage du PIB' : ''}. S’agit-il d’un excédent ou d’un déficit ?`,
    data,
    fields,
    steps,
    conclusion:
      s < 0
        ? `Le solde est négatif : c’est un **déficit budgétaire** de ${md(-s)}${pct !== null ? ` (${p(pct)} du PIB)` : pib === null ? ', soit − 5,7 % du PIB selon le document' : ''}. L’État le finance en **émettant des obligations** sur les marchés financiers, ce qui augmente la dette publique.`
        : `Le solde est positif : c’est un **excédent budgétaire**, qui permet de réduire la dette publique.`,
  };
}

// ——— 7. Taux de variation : indicateurs d’une crise ———
interface Indicateurs29 {
  cadre: string;
  dj0: number;
  dj1: number;
  dj2: number;
  c0: number;
  c1: number;
  g0: number;
  g1: number;
  u0: number;
  u1: number;
  labels: { dj: string; periode1: string; periode2: string; cg: string; u: string };
}

function indicateurs29(x: Indicateurs29): ExInstance {
  const vDj1 = r2(variation(x.dj0, x.dj1));
  const vDj2 = r2(variation(x.dj1, x.dj2));
  const vC = r2(variation(x.c0, x.c1));
  const vG = r2(variation(x.g0, x.g1));
  const ecart = r2(vC - vG);
  const du = r2(x.u1 - x.u0);
  return {
    statement: `${x.cadre} Calcule les taux de variation demandés (arrondis au dixième) et l’écart entre la croissance du crédit et celle du PIB, puis la variation du taux de chômage en points de pourcentage.`,
    data: [
      [`Indice boursier ${x.labels.periode1.split('-')[0]}`, num(x.dj0)],
      [`Indice boursier au pic (${x.labels.periode1.split('-')[1]})`, num(x.dj1)],
      [`Indice boursier au point bas (${x.labels.periode2.split('-')[1]})`, num(x.dj2)],
      [`Crédit au secteur privé (${x.labels.cg})`, `${num(x.c0)} → ${num(x.c1)} Md$`],
      [`PIB (${x.labels.cg})`, `${num(x.g0)} → ${num(x.g1)} Md$`],
      [`Taux de chômage (${x.labels.u})`, `${smart(x.u0, 1)} % → ${smart(x.u1, 1)} %`],
    ],
    fields: [
      { key: 'dj1', label: `Variation de l’indice boursier ${x.labels.periode1}`, unit: '%', expected: vDj1, tolerance: 0.6 },
      { key: 'dj2', label: `Variation de l’indice boursier ${x.labels.periode2}`, unit: '%', expected: vDj2, tolerance: 0.6 },
      { key: 'c', label: `Variation du crédit au secteur privé ${x.labels.cg}`, unit: '%', expected: vC, tolerance: 0.6 },
      { key: 'g', label: `Variation du PIB ${x.labels.cg}`, unit: '%', expected: vG, tolerance: 0.6 },
      { key: 'e', label: 'Écart crédit − PIB', unit: 'points', expected: ecart, tolerance: 0.7 },
      { key: 'u', label: `Variation du taux de chômage ${x.labels.u}`, unit: 'points', expected: du, tolerance: 0.15 },
    ],
    steps: [
      { label: `Indice boursier ${x.labels.periode1}`, formula: 'Taux de variation = (valeur d’arrivée − valeur de départ) ÷ valeur de départ × 100', calc: `(${num(x.dj1)} − ${num(x.dj0)}) ÷ ${num(x.dj0)} × 100`, result: sp(vDj1, 1) },
      { label: `Indice boursier ${x.labels.periode2}`, calc: `(${num(x.dj2)} − ${num(x.dj1)}) ÷ ${num(x.dj1)} × 100`, result: sp(vDj2, 1) },
      { label: `Crédit au secteur privé ${x.labels.cg}`, calc: `(${num(x.c1)} − ${num(x.c0)}) ÷ ${num(x.c0)} × 100`, result: sp(vC, 1) },
      { label: `PIB ${x.labels.cg}`, calc: `(${num(x.g1)} − ${num(x.g0)}) ÷ ${num(x.g0)} × 100`, result: sp(vG, 1) },
      { label: 'Écart entre les deux taux', formula: 'On soustrait deux taux : le résultat est en points de pourcentage', calc: `${smart(vC, 1)} − ${smart(vG, 1)}`, result: pts(ecart, 1) },
      { label: 'Variation du taux de chômage', formula: 'Différence entre deux taux, en points', calc: `${smart(x.u1, 1)} − ${smart(x.u0, 1)}`, result: pts(du, 1) },
    ],
    conclusion: `Le crédit progresse plus vite que la production (${pts(ecart, 1)}) : l’endettement alimente la spéculation. Après le pic, l’indice boursier chute de ${p(Math.abs(vDj2), 1)} et le chômage gagne ${smart(du, 1)} points. Attention : une baisse s’écrit avec un signe moins et ne peut jamais dépasser − 100 %.`,
  };
}

// ——— 8. Indicateurs de la crise de 2008 ———
interface Indicateurs08 {
  cadre: string;
  dj0: number;
  dj1: number;
  pi0: number;
  pi1: number;
  co0: number;
  co1: number;
  g0: number;
  g1: number;
  u0: number;
  u1: number;
}

function indicateurs08(x: Indicateurs08): ExInstance {
  const vDj = r2(variation(x.dj0, x.dj1));
  const vP = r2(variation(x.pi0, x.pi1));
  const vC = r2(variation(x.co0, x.co1));
  const vG = r2(variation(x.g0, x.g1));
  const du = r2(x.u1 - x.u0);
  return {
    statement: `${x.cadre} Calcule les taux de variation (arrondis au dixième) et la variation du taux de chômage en points de pourcentage.`,
    data: [
      ['Indice boursier', `${num(x.dj0)} → ${num(x.dj1)} points`],
      ['Production industrielle mondiale (indice)', `${num(x.pi0)} → ${num(x.pi1)}`],
      ['Commerce mondial (indice)', `${num(x.co0)} → ${num(x.co1)}`],
      ['PIB réel (indice)', `${num(x.g0)} → ${num(x.g1)}`],
      ['Taux de chômage', `${smart(x.u0, 1)} % → ${smart(x.u1, 1)} %`],
    ],
    fields: [
      { key: 'dj', label: 'Variation de l’indice boursier', unit: '%', expected: vDj, tolerance: 0.6 },
      { key: 'pi', label: 'Variation de la production industrielle', unit: '%', expected: vP, tolerance: 0.6 },
      { key: 'co', label: 'Variation du commerce mondial', unit: '%', expected: vC, tolerance: 0.6 },
      { key: 'g', label: 'Variation du PIB réel', unit: '%', expected: vG, tolerance: 0.6 },
      { key: 'u', label: 'Variation du taux de chômage', unit: 'points', expected: du, tolerance: 0.15 },
    ],
    steps: [
      { label: 'Indice boursier', formula: 'Taux de variation = (valeur d’arrivée − valeur de départ) ÷ valeur de départ × 100', calc: `(${num(x.dj1)} − ${num(x.dj0)}) ÷ ${num(x.dj0)} × 100`, result: sp(vDj, 1) },
      { label: 'Production industrielle', calc: `(${num(x.pi1)} − ${num(x.pi0)}) ÷ ${num(x.pi0)} × 100`, result: `${sp(vP, 1)} (et non ${smart(x.pi1 - x.pi0, 0)} %, qui est un écart en points d’indice)` },
      { label: 'Commerce mondial', calc: `(${num(x.co1)} − ${num(x.co0)}) ÷ ${num(x.co0)} × 100`, result: sp(vC, 1) },
      { label: 'PIB réel', calc: `(${num(x.g1)} − ${num(x.g0)}) ÷ ${num(x.g0)} × 100`, result: sp(vG, 1) },
      { label: 'Taux de chômage', formula: 'Différence entre deux taux, en points', calc: `${smart(x.u1, 1)} − ${smart(x.u0, 1)}`, result: pts(du, 1) },
    ],
    conclusion: `Le commerce mondial recule plus fortement (${sp(vC, 1)}) que la production (${sp(vP, 1)}) : la crise financière se propage à l’économie réelle et au commerce international par la contraction du crédit et la baisse de la demande.`,
  };
}

// ——— 9. Bilan bancaire et ratio de solvabilité ———
interface Banque {
  nom: string;
  interbancaireActif: number;
  credits: number;
  immo: number;
  interbancairePassif: number;
  depots: number;
  fp: number;
  exigence: number;
}

function solvabilite(b: Banque): ExInstance {
  const total = b.interbancaireActif + b.credits + b.immo;
  const seuil = r2((b.fp / b.credits) * 100);
  const ratio = r2((b.fp / total) * 100);
  const requis = r2((total * b.exigence) / 100);
  const manque = r2(Math.max(0, requis - b.fp));
  return {
    statement: `Au 31 décembre, le bilan de ${b.nom} est le suivant (en millions d’euros). 1) À partir de quel taux de non-remboursement des crédits la banque fait-elle faillite (fonds propres nuls) ? 2) On considère que tous ses actifs sont risqués : quel est son ratio fonds propres ÷ actifs ? 3) Combien de fonds propres lui manque-t-il pour respecter un ratio de ${p(b.exigence, 1)} ?`,
    data: [
      ['Actif — prêts à court terme à d’autres banques', mm(b.interbancaireActif)],
      ['Actif — crédits accordés à la clientèle', mm(b.credits)],
      ['Actif — immobilisations (titres, immobilier)', mm(b.immo)],
      ['Passif — emprunts à court terme auprès d’autres banques', mm(b.interbancairePassif)],
      ['Passif — dépôts de la clientèle', mm(b.depots)],
      ['Passif — fonds propres', mm(b.fp)],
      ['Total du bilan', mm(total)],
    ],
    fields: [
      { key: 'seuil', label: 'Taux de non-remboursement entraînant la faillite', unit: '%', expected: seuil, tolerance: 0.06 },
      { key: 'ratio', label: 'Ratio fonds propres ÷ total des actifs', unit: '%', expected: ratio, tolerance: 0.06 },
      { key: 'manque', label: `Fonds propres manquants pour atteindre ${smart(b.exigence, 1)} %`, unit: 'M€', expected: manque, tolerance: 0.1 },
    ],
    steps: [
      { label: 'Pertes que la banque peut absorber', formula: 'Les pertes sont absorbées par les fonds propres', calc: 'fonds propres', result: mm(b.fp) },
      { label: 'Taux de non-remboursement critique', formula: 'Fonds propres ÷ crédits × 100', calc: `${num(b.fp)} ÷ ${num(b.credits)} × 100`, result: p(seuil) },
      { label: 'Ratio actuel', formula: 'Fonds propres ÷ total des actifs × 100', calc: `${num(b.fp)} ÷ ${num(total)} × 100`, result: p(ratio) },
      { label: 'Fonds propres exigés', calc: `${num(total)} × ${dec(b.exigence / 100)}`, result: mm(requis) },
      { label: 'Fonds propres manquants', calc: `${smart(requis, 2)} − ${num(b.fp)}`, result: manque > 0 ? mm(manque) : 'aucun : la banque respecte déjà le ratio' },
    ],
    conclusion:
      manque > 0
        ? `Au-delà de ${p(seuil)} d’impayés, les fonds propres deviennent négatifs : faillite. Pour respecter le ratio, la banque peut **augmenter ses fonds propres** (augmentation de capital, mise en réserve des bénéfices au lieu de dividendes) ou **réduire ses actifs risqués** (moins de crédits, ou des crédits moins risqués).`
        : `Au-delà de ${p(seuil)} d’impayés, la banque fait faillite. Elle respecte déjà le ratio exigé : ses fonds propres couvrent ${p(ratio)} de ses actifs.`,
  };
}

// ——— 10. Marché des fonds prêtables (modèle illustratif) ———
interface Modele {
  a: number; // offre : Q = b·r − a
  b: number;
  c: number; // demande : Q = c − d·r
  d: number;
  rt: number; // taux testé (inférieur à l’équilibre)
  delta: number; // emprunt supplémentaire de l’État à chaque taux
}

function fondsPretables(x: Modele, illustratifDuDossier: boolean): ExInstance {
  const rEq = r2((x.c + x.a) / (x.b + x.d));
  const qEq = r2(x.b * rEq - x.a);
  const offre = r2(x.b * x.rt - x.a);
  const demande = r2(x.c - x.d * x.rt);
  const penurie = r2(demande - offre);
  const r2Eq = r2((x.c + x.delta + x.a) / (x.b + x.d));
  const q2 = r2(x.b * r2Eq - x.a);
  return {
    statement: `${illustratifDuDossier ? 'Pour lire le graphique du dossier (équilibre à 8 % pour 300), on utilise un modèle chiffré illustratif. ' : 'Modèle chiffré illustratif. '}L’offre de fonds prêtables est Q = ${num(x.b)} × r − ${num(x.a)} et la demande Q = ${num(x.c)} − ${num(x.d)} × r (r en %, Q en milliards). 1) Trouve l’équilibre. 2) Que se passe-t-il à ${p(x.rt, 0)} ? 3) L’État emprunte ${num(x.delta)} de plus à chaque niveau de taux : quel est le nouvel équilibre ?`,
    data: [
      ['Offre (épargnants)', `Q = ${num(x.b)} × r − ${num(x.a)}`],
      ['Demande (emprunteurs)', `Q = ${num(x.c)} − ${num(x.d)} × r`],
      ['Taux testé', p(x.rt, 0)],
      ['Emprunt supplémentaire de l’État', num(x.delta)],
    ],
    fields: [
      { key: 'r', label: 'Taux d’intérêt d’équilibre', unit: '%', expected: rEq, tolerance: 0.06 },
      { key: 'q', label: 'Quantité échangée à l’équilibre', unit: 'Md', expected: qEq, tolerance: 0.6 },
      { key: 'o', label: `Quantité offerte à ${smart(x.rt, 0)} %`, unit: 'Md', expected: offre, tolerance: 0.6 },
      { key: 'd', label: `Quantité demandée à ${smart(x.rt, 0)} %`, unit: 'Md', expected: demande, tolerance: 0.6 },
      { key: 'p', label: `Pénurie à ${smart(x.rt, 0)} % (demande − offre)`, unit: 'Md', expected: penurie, tolerance: 0.6 },
      { key: 'r2', label: 'Nouveau taux d’équilibre après l’emprunt public', unit: '%', expected: r2Eq, tolerance: 0.06 },
    ],
    steps: [
      { label: 'Équilibre : offre = demande', calc: `${num(x.b)} r − ${num(x.a)} = ${num(x.c)} − ${num(x.d)} r, donc ${num(x.b + x.d)} r = ${num(x.c + x.a)}`, result: `r* = ${p(rEq)}` },
      { label: 'Quantité d’équilibre', calc: `${num(x.b)} × ${smart(rEq, 2)} − ${num(x.a)}`, result: `Q* = ${smart(qEq, 2)}` },
      { label: `Offre et demande à ${smart(x.rt, 0)} %`, calc: `offre = ${num(x.b)} × ${num(x.rt)} − ${num(x.a)} ; demande = ${num(x.c)} − ${num(x.d)} × ${num(x.rt)}`, result: `${smart(offre, 2)} offerts, ${smart(demande, 2)} demandés` },
      { label: 'Situation', calc: `${smart(demande, 2)} − ${smart(offre, 2)}`, result: `pénurie de ${smart(penurie, 2)} : le taux tend à monter` },
      { label: 'Nouvelle demande : Q = ' + `${num(x.c + x.delta)} − ${num(x.d)} × r`, calc: `${num(x.b + x.d)} r = ${num(x.c + x.delta + x.a)}`, result: `r = ${p(r2Eq)} (quantité ${smart(q2, 2)})` },
    ],
    conclusion: `Un taux inférieur à l’équilibre provoque une **pénurie** de fonds prêtables. Quand l’État emprunte davantage, la demande se déplace vers la droite et le taux d’équilibre passe de ${p(rEq)} à ${p(r2Eq)} : les projets privés qui n’étaient rentables qu’au taux initial sont abandonnés. C’est l’**effet d’éviction**.`,
  };
}

// ——— 11. Capacité ou besoin de financement de trois agents ———
interface Agents {
  epM: number;
  invM: number;
  epE: number;
  invE: number;
  epA: number;
  invA: number;
}

function agents(x: Agents, note: string): ExInstance {
  const sM = x.epM - x.invM;
  const sE = x.epE - x.invE;
  const sA = x.epA - x.invA;
  const qual = (s: number) => (s >= 0 ? `capacité de ${m(s)}` : `besoin de ${m(-s)}`);
  return {
    statement: `${note} Pour chaque agent, indique s’il est en capacité ou en besoin de financement et calcule le montant (capacité positive, besoin négatif).`,
    data: [
      ['Ménage — épargne', m(x.epM)],
      ['Ménage — investissement (logement)', m(x.invM)],
      ['Entreprise — épargne (bénéfices conservés)', m(x.epE)],
      ['Entreprise — investissement', m(x.invE)],
      ['Commune — épargne', m(x.epA)],
      ['Commune — investissement (nouvelle école)', m(x.invA)],
    ],
    fields: [
      { key: 'm', label: 'Ménage', unit: '€', expected: sM, tolerance: 0.5 },
      { key: 'e', label: 'Entreprise', unit: '€', expected: sE, tolerance: 0.5 },
      { key: 'a', label: 'Commune', unit: '€', expected: sA, tolerance: 0.5 },
    ],
    steps: [
      { label: 'Ménage', formula: 'Épargne − investissement', calc: `${num(x.epM)} − ${num(x.invM)}`, result: qual(sM) },
      { label: 'Entreprise', calc: `${num(x.epE)} − ${num(x.invE)}`, result: qual(sE) },
      { label: 'Commune', calc: `${num(x.epA)} − ${num(x.invA)}`, result: qual(sA) },
    ],
    conclusion: `Un agent en besoin peut épargner (l’entreprise et la commune épargnent), mais pas assez pour couvrir ses investissements. Le financement de l’économie consiste à faire circuler les fonds des agents en capacité vers les agents en besoin, directement ou par les banques.`,
  };
}

// ——— Catalogue ———

const prenoms = ['Karim', 'Inès', 'Lucas', 'Sofia', 'Hugo', 'Camille', 'Yanis', 'Léa'];
const entreprises: [string, string][] = [
  ['Atelier Brun', 'sacs en cuir'],
  ['Cycles Martin', 'vélos'],
  ['Céramiques du Sud', 'vases'],
  ['Studio Nova', 'casques audio'],
  ['Boulangerie Petit', 'gâteaux de fête'],
];

export const exercices: Exercise[] = [
  {
    id: 'ex-interets',
    chapter: 'financement',
    notion: 'taux-interet',
    title: 'Calculer les intérêts d’un emprunt',
    summary: 'Intérêts et somme remboursée pour un prêt d’un an.',
    source: 'Dossier « Financement », étude de cas de l’entrepreneur (10 000 € à 6 %)',
    formulas: ['Intérêts = capital × taux', 'Somme remboursée = capital + intérêts'],
    method: 'Convertis toujours le taux en nombre décimal (6 % = 0,06) avant de multiplier. Distingue bien le montant des intérêts de la somme totale remboursée.',
    original: () => interets(10000, 6, 'Le 1er janvier 2023, un entrepreneur a besoin de financer une campagne de marketing sur les réseaux sociaux.'),
    variant: (rand) => interets(randInt(rand, 3, 40) * 1000, randInt(rand, 4, 18) / 2, `${pick(rand, prenoms)} veut financer un projet professionnel.`),
  },
  {
    id: 'ex-pouvoir-achat',
    chapter: 'financement',
    notion: 'taux-reel',
    title: 'Inflation et pouvoir d’achat',
    summary: 'Ce que vaut une épargne quand les prix augmentent.',
    source: 'Dossier « Financement », étude de cas (500 € et 2 % d’inflation)',
    formulas: ['Prix final = prix initial × (1 + inflation)', 'Valeur réelle = somme ÷ (1 + inflation)'],
    method: 'L’inflation ne change pas le montant de ton épargne, mais ce qu’elle permet d’acheter. Compare ce que coûtera le bien avec ce que vaut ton argent en « euros constants ».',
    original: () => pouvoirAchat(500, 2, 'un téléphone'),
    variant: (rand) => pouvoirAchat(randInt(rand, 6, 30) * 50, randInt(rand, 2, 16) / 2, pick(rand, ['un ordinateur portable', 'un vélo', 'une console de jeux', 'une montre connectée'])),
  },
  {
    id: 'ex-taux-reel',
    chapter: 'financement',
    notion: 'taux-reel',
    title: 'Taux d’intérêt nominal et taux réel',
    summary: 'Somme remboursée en valeur nominale et en valeur réelle.',
    source: 'Dossier « Financement », question 3 (10 000 € à 8 %, IPC + 3 %)',
    formulas: ['Taux réel ≈ taux nominal − taux d’inflation', 'Valeur nominale = capital × (1 + taux nominal)', 'Valeur réelle ≈ capital × (1 + taux réel)'],
    method: 'Le taux réel se calcule en retranchant l’inflation du taux nominal. La méthode du cours est l’approximation ; le calcul exact (diviser par 1 + inflation) donne un résultat très proche, accepté aussi.',
    original: () => tauxReel(10000, 8, 3, 'Une banque', 'une entreprise'),
    variant: (rand) => tauxReel(randInt(rand, 5, 30) * 1000, randInt(rand, 4, 22) / 2, randInt(rand, 1, 14) / 2, pick(rand, ['Une banque', 'Un investisseur', 'Une assurance']), pick(rand, ['une PME', 'un particulier', 'une start-up'])),
  },
  {
    id: 'ex-revenu-disponible',
    chapter: 'financement',
    notion: 'revenu-disponible',
    title: 'Revenu disponible, épargne et capacité de financement',
    summary: 'Le cas de Nadège : du salaire brut à la capacité de financement.',
    source: 'Dossier « Financement », étude de cas de Nadège',
    formulas: ['Revenu disponible = revenus primaires + transferts − prélèvements obligatoires', 'Épargne = revenu disponible − consommation', 'Taux d’épargne = épargne ÷ revenu disponible × 100', 'Capacité ou besoin = épargne − investissement'],
    method: 'Additionne tous les revenus du mois, retire les cotisations et l’impôt, puis multiplie par 12. Retire la consommation pour obtenir l’épargne, puis l’investissement pour obtenir la capacité (positive) ou le besoin (négatif).',
    original: () =>
      revenuDisponible({ nom: 'Nadège', salaire: 2000, pension: 500, af: 140, apl: 110, cotis: 300, ir: 200, conso: 60, invest: 6000, objetInvest: 'l’achat de son studio', achat: 7000 }),
    variant: (rand) => {
      const salaire = randInt(rand, 30, 70) * 50;
      return revenuDisponible({
        nom: pick(rand, prenoms),
        salaire,
        pension: rand() < 0.5 ? 0 : randInt(rand, 2, 12) * 50,
        af: randInt(rand, 0, 30) * 10,
        apl: randInt(rand, 0, 25) * 10,
        cotis: Math.round((salaire * 0.15) / 10) * 10,
        ir: randInt(rand, 5, 45) * 10,
        conso: randInt(rand, 10, 18) * 5,
        invest: randInt(rand, 4, 24) * 500,
        objetInvest: pick(rand, ['l’achat de son appartement', 'des travaux dans son logement', 'l’achat d’un studio à louer']),
        achat: randInt(rand, 6, 30) * 500,
      });
    },
  },
  {
    id: 'ex-autofinancement',
    chapter: 'financement',
    notion: 'autofinancement',
    title: 'Le financement interne d’une entreprise',
    summary: 'Du chiffre d’affaires à la capacité d’autofinancement : le cas Najma.',
    source: 'Dossier « Financement », étude de cas de l’entreprise Najma',
    formulas: ['CA = quantité × prix', 'VA = CA − consommations intermédiaires', 'EBE = VA − rémunération des salariés − impôts sur la production', 'Bénéfice conservé = EBE − intérêts − dividendes − IS − amortissements', 'Autofinancement = amortissements + bénéfice conservé'],
    method: 'Descends la cascade dans l’ordre, sans sauter d’étape. Pense à rajouter les amortissements au bénéfice conservé : ils restent dans l’entreprise.',
    original: () =>
      autofinancement({ nom: 'Najma', produit: 'jeans', q: 20000, prix: 50, ci: 400000, rs: 350000, ip: 50000, interets: 30000, dividendes: 25000, is: 20000, amort: 40000, invest: 300000 }),
    variant: (rand) => {
      const [nom, produit] = pick(rand, entreprises);
      const q = randInt(rand, 5, 40) * 1000;
      const prix = randInt(rand, 4, 24) * 5;
      const ca = q * prix;
      const round = (x: number) => Math.max(1000, Math.round(x / 1000) * 1000);
      const ci = round(ca * (0.35 + rand() * 0.12));
      const rs = round(ca * (0.24 + rand() * 0.08));
      const ip = round(ca * (0.03 + rand() * 0.03));
      const ebe = ca - ci - rs - ip;
      const interets = round(ebe * (0.08 + rand() * 0.08));
      const dividendes = round(ebe * (0.08 + rand() * 0.08));
      const is = round(ebe * (0.08 + rand() * 0.06));
      const amort = round(ebe * (0.15 + rand() * 0.1));
      const af = amort + (ebe - interets - dividendes - is - amort);
      const invest = Math.round((af * (1.2 + rand() * 1.8)) / 10000) * 10000;
      return autofinancement({ nom, produit, q, prix, ci, rs, ip, interets, dividendes, is, amort, invest });
    },
  },
  {
    id: 'ex-solde-budgetaire',
    chapter: 'financement',
    notion: 'budget-etat',
    title: 'Le solde budgétaire de l’État',
    summary: 'Recettes, dépenses et déficit du projet de loi de finances 2023.',
    source: 'Dossier « Financement », PLF 2023 (document b)',
    formulas: ['Solde budgétaire = recettes − dépenses', 'Solde en % du PIB = solde ÷ PIB × 100'],
    method: 'Le solde est négatif quand les dépenses dépassent les recettes : on parle alors de déficit. N’oublie pas le solde des budgets annexes, qui s’ajoute (ici, il est négatif).',
    original: () => soldeBudgetaire(345.1, 500.2, -3.4, null, 'Projet de loi de finances pour 2023 (en milliards d’euros).'),
    variant: (rand) => {
      const recettes = randInt(rand, 2800, 4200) / 10;
      const depenses = r2(recettes + randInt(rand, 300, 1800) / 10);
      return soldeBudgetaire(recettes, depenses, -randInt(rand, 0, 60) / 10, randInt(rand, 2400, 3200), 'Données fictives (en milliards d’euros) construites sur le modèle du PLF 2023.');
    },
  },
  {
    id: 'ex-indicateurs-1929',
    chapter: 'crises',
    notion: 'crise-1929',
    title: 'Les indicateurs de la crise de 1929',
    summary: 'Taux de variation et écarts en points à partir des graphiques du dossier.',
    source: 'Dossier « Crises financières », question 3 (documents e à h, valeurs lues sur les graphiques)',
    formulas: ['Taux de variation = (arrivée − départ) ÷ départ × 100', 'Écart entre deux taux = différence en points de pourcentage'],
    method: 'Pour une grandeur (indice, milliards), calcule un taux de variation. Pour comparer deux taux (croissance du crédit et du PIB, taux de chômage), fais une différence en points de pourcentage.',
    original: () =>
      indicateurs29({
        cadre: 'Valeurs lues sur les graphiques du dossier pour les États-Unis (lecture approximative).',
        dj0: 100, dj1: 350, dj2: 50, c0: 105, c1: 162, g0: 72, g1: 105, u0: 3, u1: 25,
        labels: { dj: 'Dow Jones', periode1: '1920-1929', periode2: '1929-1932', cg: '1920-1929', u: '1929-1933' },
      }),
    variant: (rand) => {
      const c0 = randInt(rand, 80, 130);
      const g0 = randInt(rand, 55, 95);
      return indicateurs29({
        cadre: 'Un pays imaginaire traverse une crise du même type (données fictives).',
        dj0: 100,
        dj1: randInt(rand, 22, 45) * 10,
        dj2: randInt(rand, 6, 18) * 5,
        c0,
        c1: Math.round(c0 * (1.3 + rand() * 0.4)),
        g0,
        g1: Math.round(g0 * (1.2 + rand() * 0.25)),
        u0: randInt(rand, 4, 12) / 2,
        u1: randInt(rand, 30, 60) / 2,
        labels: { dj: 'Indice boursier', periode1: 'année 0-année 9', periode2: 'année 9-année 12', cg: 'de l’année 0 à l’année 9', u: 'de l’année 9 à l’année 13' },
      });
    },
  },
  {
    id: 'ex-indicateurs-2008',
    chapter: 'crises',
    notion: 'subprimes',
    title: 'Les indicateurs de la crise de 2008',
    summary: 'Bourse, production, commerce, PIB et chômage pendant la Grande Récession.',
    source: 'Dossier « Crises financières », question 3 (documents l à q, valeurs lues sur les graphiques)',
    formulas: ['Taux de variation = (arrivée − départ) ÷ départ × 100', 'Variation d’un taux = différence en points'],
    method: 'Avec des indices (base 100 ou autre), calcule toujours un taux de variation : un écart de 12 points d’indice n’est pas une baisse de 12 %.',
    original: () =>
      indicateurs08({ cadre: 'Valeurs lues sur les graphiques du dossier (lecture arrondie), 2008-2010.', dj0: 12000, dj1: 6000, pi0: 86, pi1: 74, co0: 84, co1: 68, g0: 100, g1: 96, u0: 5, u1: 10 }),
    variant: (rand) => {
      const dj0 = randInt(rand, 8, 20) * 1000;
      const pi0 = randInt(rand, 80, 110);
      const co0 = randInt(rand, 80, 110);
      return indicateurs08({
        cadre: 'Une crise imaginaire (données fictives).',
        dj0,
        dj1: Math.round((dj0 * (0.4 + rand() * 0.3)) / 100) * 100,
        pi0,
        pi1: Math.round(pi0 * (0.8 + rand() * 0.12)),
        co0,
        co1: Math.round(co0 * (0.72 + rand() * 0.15)),
        g0: 100,
        g1: randInt(rand, 90, 98),
        u0: randInt(rand, 6, 14) / 2,
        u1: randInt(rand, 16, 26) / 2,
      });
    },
  },
  {
    id: 'ex-solvabilite',
    chapter: 'crises',
    notion: 'regulation-bale',
    title: 'Bilan bancaire et ratio de solvabilité',
    summary: 'Seuil de faillite et fonds propres exigés par Bâle III.',
    source: 'Dossier « Crises financières », étude de cas (document d)',
    formulas: ['Taux d’impayés critique = fonds propres ÷ crédits × 100', 'Ratio = fonds propres ÷ actifs pondérés par les risques × 100'],
    method: 'Les pertes de la banque sont absorbées par ses fonds propres : la faillite survient quand les pertes dépassent les fonds propres. Pour le ratio, l’énoncé précise ce que l’on compte comme risques (ici, tous les actifs).',
    original: () =>
      solvabilite({ nom: 'la banque du dossier', interbancaireActif: 50, credits: 850, immo: 100, interbancairePassif: 120, depots: 800, fp: 80, exigence: 10.5 }),
    variant: (rand) => {
      const credits = randInt(rand, 10, 30) * 50;
      const interbancaireActif = randInt(rand, 2, 15) * 10;
      const immo = randInt(rand, 5, 20) * 10;
      const total = credits + interbancaireActif + immo;
      const fp = Math.round(total * (0.05 + rand() * 0.05));
      const interbancairePassif = Math.round((total - fp) * (0.08 + rand() * 0.1));
      const depots = total - fp - interbancairePassif;
      return solvabilite({ nom: pick(rand, ['la Banque du Littoral', 'la Banque Horizon', 'la Caisse Centrale']), interbancaireActif, credits, immo, interbancairePassif, depots, fp, exigence: pick(rand, [8, 10.5, 12]) });
    },
  },
  {
    id: 'ex-fonds-pretables',
    chapter: 'financement',
    notion: 'fonds-pretables',
    title: 'Lire le marché des fonds prêtables',
    summary: 'Équilibre, pénurie et déplacement de la demande, en chiffres.',
    source: 'Dossier « Financement », documents a (équilibre à 8 % et 300) et b (effet d’éviction, 8 % → 12 %)',
    formulas: ['À l’équilibre : quantité offerte = quantité demandée', 'Pénurie = demande − offre (si le taux est trop bas)'],
    method: 'Égalise l’offre et la demande pour trouver le taux d’équilibre. À un taux plus bas, calcule chaque quantité : si la demande dépasse l’offre, il y a pénurie. Un emprunt public ajoute une quantité à la demande à chaque taux.',
    original: () => fondsPretables({ a: 100, b: 50, c: 700, d: 50, rt: 4, delta: 400 }, true),
    variant: (rand) => {
      const rStar = randInt(rand, 3, 10);
      const qStar = randInt(rand, 4, 12) * 50;
      const b = pick(rand, [20, 25, 40, 50]);
      const d = pick(rand, [20, 25, 40, 50]);
      const kMax = Math.max(1, Math.min(3, Math.floor(qStar / b), rStar - 1));
      const k = randInt(rand, 1, kMax);
      return fondsPretables({ a: b * rStar - qStar, b, c: qStar + d * rStar, d, rt: rStar - k, delta: pick(rand, [100, 150, 200, 300]) }, false);
    },
  },
  {
    id: 'ex-capacite',
    chapter: 'financement',
    notion: 'capacite-besoin',
    title: 'Capacité ou besoin de financement',
    summary: 'Classer trois agents selon le solde épargne − investissement.',
    source: 'Exercice construit sur le modèle du dossier « Financement » (document a)',
    formulas: ['Capacité (+) ou besoin (−) = épargne − investissement'],
    method: 'Un solde positif signifie une capacité de financement, un solde négatif un besoin. Écris le besoin avec un signe moins.',
    original: () =>
      agents({ epM: 12000, invM: 9000, epE: 50000, invE: 80000, epA: 2000000, invA: 5000000 }, 'Le tableau de la question 1 du dossier n’apparaît pas dans les supports : cet exercice reprend la même méthode avec des données fictives.'),
    variant: (rand) =>
      agents(
        {
          epM: randInt(rand, 4, 30) * 1000,
          invM: randInt(rand, 0, 25) * 1000,
          epE: randInt(rand, 20, 200) * 1000,
          invE: randInt(rand, 30, 300) * 1000,
          epA: randInt(rand, 5, 40) * 100000,
          invA: randInt(rand, 10, 60) * 100000,
        },
        'Données fictives.',
      ),
  },
];

export const exerciceById: Record<string, Exercise> = Object.fromEntries(exercices.map((e) => [e.id, e]));
