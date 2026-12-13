import type { ChapterId, Level, Qcm } from '../types';

/** Crée une question. La première option est la bonne ; `why` explique chaque mauvaise option, dans l’ordre. */
export function questionMaker(chapter: ChapterId) {
  return (
    id: string,
    notion: string,
    level: Level,
    q: string,
    options: [string, string, string, string],
    explain: string,
    why?: [string | null, string | null, string | null],
  ): Qcm => ({ id, chapter, notion, level, q, options, explain, why });
}
