import type { ChapterId } from './types';

/** Parcours « Réviser en 1 heure » : le minimum pour les trois questions du devoir, dans l’ordre. */
export interface SprintBlock {
  id: string;
  chapter: ChapterId | null;
  /** Minutes de début et de fin dans l’heure. */
  from: number;
  to: number;
  title: string;
  goal: string;
  links: { to: string; label: string }[];
  /** Fiches dont on affiche la définition et « À retenir ». */
  fiches: string[];
  /** Affiche la liste « un auteur, une idée ». */
  authors?: boolean;
  quiz: { to: string; label: string };
}

export const SPRINT_MINUTES = 60;

export const sprint: SprintBlock[] = [
  {
    id: 'auteurs',
    chapter: 'histoire',
    from: 0,
    to: 15,
    title: 'Question 1 : les grands auteurs',
    goal: 'Pour chaque auteur : son courant, son idée centrale et les notions à citer. Le tableau État et marché donne les oppositions.',
    links: [
      { to: '/cours/histoire/synthese/etat-marche', label: 'Tableau État et marché' },
      { to: '/cours/histoire/synthese/plan-auteurs', label: 'Plan type de la question' },
    ],
    fiches: [],
    authors: true,
    quiz: { to: '/entrainement/qcm?ch=histoire&n=5&lvl=1', label: '5 QCM sur les auteurs' },
  },
  {
    id: 'financement',
    chapter: 'financement',
    from: 15,
    to: 35,
    title: 'Question 2 : le financement',
    goal: 'Qui a un besoin de financement, comment il se finance (interne, externe, direct, indirect) et à quel taux.',
    links: [
      { to: '/cours/financement/synthese/carte-financement', label: 'Carte du financement' },
      { to: '/cours/financement/synthese/formules', label: 'Formules' },
    ],
    fiches: ['capacite-besoin', 'financement-externe', 'actions-obligations', 'taux-interet', 'taux-reel', 'fonds-pretables', 'effet-eviction'],
    quiz: { to: '/entrainement/qcm?ch=financement&n=5&lvl=1', label: '5 QCM sur le financement' },
  },
  {
    id: 'crises',
    chapter: 'crises',
    from: 35,
    to: 55,
    title: 'Question 3 : les crises économiques et financières',
    goal: 'Le mécanisme commun (bulle, krach, crise bancaire, récession), les exemples de 1929 et 2008, puis la régulation.',
    links: [{ to: '/cours/crises/comparaison-1929-2008', label: 'Tableau 1929 / 2008' }],
    fiches: ['crise-eco-fi', 'bulles', 'crise-1929', 'subprimes', 'titrisation', 'comparaison-1929-2008', 'regulation-bale'],
    quiz: { to: '/entrainement/qcm?ch=crises&n=5&lvl=1', label: '5 QCM sur les crises' },
  },
  {
    id: 'erreurs',
    chapter: null,
    from: 55,
    to: 60,
    title: 'Les 5 dernières minutes : tes erreurs',
    goal: 'Reprends seulement les questions ratées pendant l’heure.',
    links: [],
    fiches: [],
    quiz: { to: '/entrainement/qcm?mode=erreurs&n=10', label: 'Refaire mes erreurs' },
  },
];
