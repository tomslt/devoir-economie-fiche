import type { ChapterId, Flashcard } from '../types';
import { cardsHistoire } from './histoire';
import { cardsFinancement } from './financement';
import { cardsCrises } from './crises';

export const cards: Flashcard[] = [...cardsHistoire, ...cardsFinancement, ...cardsCrises];

export const cardById: Record<string, Flashcard> = Object.fromEntries(cards.map((x) => [x.id, x]));

export function cardsOf(chapter: ChapterId): Flashcard[] {
  return cards.filter((x) => x.chapter === chapter);
}
