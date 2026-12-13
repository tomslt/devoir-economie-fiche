import type { Chapter, ChapterId } from './types';

export const chapters: Chapter[] = [
  {
    id: 'histoire',
    num: 1,
    title: 'Histoire de la pensée économique',
    short: 'Auteurs',
    description:
      'Des mercantilistes à la croissance endogène : les courants, les auteurs et leur vision du rôle de l’État et du marché.',
    examLabel: 'Question 1 du devoir : les grands auteurs',
  },
  {
    id: 'financement',
    num: 2,
    title: 'Financement de l’économie',
    short: 'Financement',
    description:
      'Agents à capacité et à besoin de financement, financement direct et indirect, actions et obligations, taux d’intérêt et budget de l’État.',
    examLabel: 'Question 2 du devoir : le financement',
  },
  {
    id: 'crises',
    num: 3,
    title: 'Crises économiques et financières',
    short: 'Crises',
    description:
      'Bulles spéculatives, krach de 1929, crise des subprimes, mécanismes de propagation et régulation du système financier.',
    examLabel: 'Question 3 du devoir : les crises économiques et financières',
  },
];

export const chapterById: Record<ChapterId, Chapter> = Object.fromEntries(chapters.map((c) => [c.id, c])) as Record<
  ChapterId,
  Chapter
>;

export function isChapterId(s: string | undefined): s is ChapterId {
  return s === 'histoire' || s === 'financement' || s === 'crises';
}
