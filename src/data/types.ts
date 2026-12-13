// Types des données pédagogiques.
// Le texte « riche » utilise une syntaxe légère interprétée par components/Rich.tsx :
//   **gras**, [[id-fiche|libellé]] pour un lien interne,
//   blocs séparés par une ligne vide, listes « - », listes ordonnées « 1. »,
//   directives « ::formula », « ::flow », « ::table », « ::note », « ::figure », « ::quote ».

export type ChapterId = 'histoire' | 'financement' | 'crises';

export interface Chapter {
  id: ChapterId;
  num: 1 | 2 | 3;
  title: string;
  short: string;
  description: string;
  examLabel: string;
}

export interface AuthorInfo {
  name: string;
  period: string;
  courant: string;
  idee: string;
  concepts: string[];
}

export interface Fiche {
  id: string;
  chapter: ChapterId;
  title: string;
  summary: string;
  author?: AuthorInfo;
  definition: string;
  explication: string;
  mecanisme: string;
  exemple: string;
  retenir: string[];
  piege: string;
  question: {
    q: string;
    elements: string[];
    keywords: string[];
  };
  sources: string[];
}

export interface Synthese {
  id: string;
  chapter: ChapterId;
  title: string;
  summary: string;
  body: string;
}

export type Level = 1 | 2 | 3;

export interface Qcm {
  id: string;
  chapter: ChapterId;
  notion: string;
  level: Level;
  q: string;
  /** La première option est la bonne réponse ; l'interface mélange l'ordre. */
  options: string[];
  explain: string;
  /** Pourquoi chaque mauvaise option est fausse (même ordre que options[1..]). */
  why?: (string | null)[];
}

export interface Flashcard {
  id: string;
  chapter: ChapterId;
  notion: string;
  front: string;
  back: string;
}

export interface Keyword {
  label: string;
  variants: string[];
}

export interface ExamQuestion {
  id: string;
  chapter: ChapterId;
  title: string;
  prompt: string;
  context?: string;
  minutes: number;
  model: string;
  notions: string[];
  keywords: Keyword[];
  mecanismes: string[];
  exemples: string[];
  oublis: string[];
  grille: { critere: string; points: number }[];
}

export interface Sujet {
  id: string;
  title: string;
  focus: string;
  questions: [string, string, string];
}

export interface ExField {
  key: string;
  label: string;
  unit: string;
  expected: number;
  tolerance: number;
}

export interface ExStep {
  label: string;
  formula?: string;
  calc: string;
  result: string;
}

export interface ExInstance {
  statement: string;
  data: [string, string][];
  fields: ExField[];
  steps: ExStep[];
  conclusion: string;
}

export interface Exercise {
  id: string;
  chapter: ChapterId;
  notion: string;
  title: string;
  summary: string;
  source: string;
  formulas: string[];
  method: string;
  original: () => ExInstance;
  variant: (rand: () => number) => ExInstance;
}

export interface SourceDoc {
  id: string;
  title: string;
  kind: string;
  usage: string;
}

export interface Divergence {
  id: string;
  topic: string;
  where: string;
  detail: string;
  retenir: string;
  fiche?: string;
}
