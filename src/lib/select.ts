import type { Flashcard, Qcm } from '../data/types';
import type { State } from './store';
import { shuffle } from './random';

// Choix des questions et des cartes : on fait revenir les erreurs, on privilégie ce qui n’a jamais été vu,
// puis ce qui a été vu il y a le plus longtemps. L’ordre final est mélangé.

export function pickQuestions(pool: Qcm[], n: number, state: State, rand: () => number = Math.random): Qcm[] {
  const wrong = shuffle(pool.filter((q) => state.qcm[q.id]?.last === 0), rand);
  const unseen = shuffle(pool.filter((q) => !state.qcm[q.id]), rand);
  const seen = pool
    .filter((q) => state.qcm[q.id]?.last === 1)
    .sort((a, b) => state.qcm[a.id].at - state.qcm[b.id].at);
  const out: Qcm[] = [];
  const take = (list: Qcm[], max: number) => {
    for (const q of list) {
      if (out.length >= n || max <= 0) break;
      if (!out.includes(q)) {
        out.push(q);
        max--;
      }
    }
  };
  take(wrong, Math.ceil(n * 0.3));
  take(unseen, n);
  take(seen, n);
  take(wrong, n);
  return shuffle(out, rand);
}

export function orderCards(pool: Flashcard[], state: State, rand: () => number = Math.random): Flashcard[] {
  const rank = (c: Flashcard) => {
    const r = state.cards[c.id];
    if (!r) return 1;
    if (r.last === 0) return 0;
    return 1 + r.box;
  };
  return shuffle(pool, rand).sort((a, b) => {
    const d = rank(a) - rank(b);
    if (d !== 0) return d;
    return (state.cards[a.id]?.at ?? 0) - (state.cards[b.id]?.at ?? 0);
  });
}

/** Une autre question sur la même notion, pas encore proposée dans la session. */
export function followUp(pool: Qcm[], notion: string, exclude: Set<string>, state: State): Qcm | null {
  const candidates = pool.filter((q) => q.notion === notion && !exclude.has(q.id));
  if (!candidates.length) return null;
  const unseen = candidates.filter((q) => !state.qcm[q.id]);
  const list = unseen.length ? unseen : candidates;
  return list[Math.floor(Math.random() * list.length)];
}
