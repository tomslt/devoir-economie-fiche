import type { ChapterId, Flashcard, Qcm } from '../data/types';
import type { State } from './store';
import { fiches, fichesOf } from '../data/fiches';
import { qcms } from '../data/qcm';
import { cards } from '../data/flashcards';

// Calcul de la maîtrise d’une notion (= une fiche de cours) à partir des QCM, des cartes et de l’auto-évaluation.
// Score = 50 % QCM (dernière réponse juste à chaque question) + 30 % cartes (boîte de Leitner) + 20 % fiche.

export type NotionStatus = 'new' | 'progress' | 'review' | 'mastered';

export interface NotionMastery {
  id: string;
  score: number;
  status: NotionStatus;
  qTotal: number;
  qRight: number;
  qSeen: number;
  cTotal: number;
  cKnown: number;
  errors: number;
  fiche: 'none' | 'read' | 'mastered';
}

function groupBy<T>(items: T[], key: (x: T) => string): Record<string, T[]> {
  const out: Record<string, T[]> = {};
  for (const it of items) (out[key(it)] ??= []).push(it);
  return out;
}

export const qcmByNotion: Record<string, Qcm[]> = groupBy(qcms, (q) => q.notion);
export const cardsByNotion: Record<string, Flashcard[]> = groupBy(cards, (c) => c.notion);

export const MASTERED_BOX = 3;

export function notionMastery(state: State, id: string): NotionMastery {
  const qs = qcmByNotion[id] ?? [];
  const cs = cardsByNotion[id] ?? [];
  let qRight = 0;
  let qSeen = 0;
  let errors = 0;
  for (const q of qs) {
    const r = state.qcm[q.id];
    if (!r) continue;
    qSeen++;
    if (r.last === 1) qRight++;
    else errors++;
  }
  let cSum = 0;
  let cKnown = 0;
  let cSeen = 0;
  for (const c of cs) {
    const r = state.cards[c.id];
    if (!r) continue;
    cSeen++;
    cSum += Math.min(r.box, MASTERED_BOX) / MASTERED_BOX;
    if (r.box >= MASTERED_BOX) cKnown++;
    if (r.last === 0) errors++;
  }
  const f = state.fiches[id];
  const fiche: NotionMastery['fiche'] = f?.mastered ? 'mastered' : f?.read ? 'read' : 'none';
  const parts: [number, number][] = [];
  if (qs.length) parts.push([qRight / qs.length, 0.5]);
  if (cs.length) parts.push([cSum / cs.length, 0.3]);
  parts.push([fiche === 'mastered' ? 1 : fiche === 'read' ? 0.4 : 0, 0.2]);
  const wSum = parts.reduce((s, [, w]) => s + w, 0);
  const score = parts.reduce((s, [v, w]) => s + v * w, 0) / wSum;
  const active = fiche !== 'none' || qSeen > 0 || cSeen > 0;
  let status: NotionStatus;
  if (!active) status = 'new';
  else if (errors > 0) status = 'review';
  else if (score >= 0.75) status = 'mastered';
  else status = 'progress';
  return { id, score, status, qTotal: qs.length, qRight, qSeen, cTotal: cs.length, cKnown, errors, fiche };
}

export function allMastery(state: State): Record<string, NotionMastery> {
  return Object.fromEntries(fiches.map((f) => [f.id, notionMastery(state, f.id)]));
}

export interface ProgressSummary {
  score: number;
  mastered: number;
  review: number;
  started: number;
  total: number;
}

function summarize(list: NotionMastery[]): ProgressSummary {
  const total = list.length;
  return {
    score: total ? list.reduce((s, m) => s + m.score, 0) / total : 0,
    mastered: list.filter((m) => m.status === 'mastered').length,
    review: list.filter((m) => m.status === 'review').length,
    started: list.filter((m) => m.status !== 'new').length,
    total,
  };
}

export function chapterProgress(all: Record<string, NotionMastery>, chapter: ChapterId): ProgressSummary {
  return summarize(fichesOf(chapter).map((f) => all[f.id]));
}

export function globalProgress(all: Record<string, NotionMastery>): ProgressSummary {
  return summarize(fiches.map((f) => all[f.id]));
}

/** Notions à travailler en priorité : erreurs d’abord, puis scores les plus faibles parmi les notions commencées. */
export function weakNotions(all: Record<string, NotionMastery>, chapter?: ChapterId): NotionMastery[] {
  const list = fiches.filter((f) => !chapter || f.chapter === chapter).map((f) => all[f.id]);
  const review = list.filter((m) => m.status === 'review').sort((a, b) => b.errors - a.errors || a.score - b.score);
  const progress = list.filter((m) => m.status === 'progress').sort((a, b) => a.score - b.score);
  const fresh = list.filter((m) => m.status === 'new');
  return [...review, ...progress, ...fresh];
}
