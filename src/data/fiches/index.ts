import type { ChapterId, Fiche } from '../types';
import { fichesHistoire } from './histoire';
import { fichesFinancement } from './financement';
import { fichesCrises } from './crises';

export const fiches: Fiche[] = [...fichesHistoire, ...fichesFinancement, ...fichesCrises];

export const ficheById: Record<string, Fiche> = Object.fromEntries(fiches.map((f) => [f.id, f]));

export function fichesOf(chapter: ChapterId): Fiche[] {
  return fiches.filter((f) => f.chapter === chapter);
}
