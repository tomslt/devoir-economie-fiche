import { useSyncExternalStore } from 'react';

// Sauvegarde de la progression dans le navigateur (localStorage). Aucun compte n'est nécessaire.

export interface QcmRecord {
  seen: number;
  correct: number;
  last: 0 | 1;
  at: number;
}

export interface CardRecord {
  box: number;
  seen: number;
  last: 0 | 1;
  at: number;
}

export interface ExerciseRecord {
  attempts: number;
  solved: number;
  at: number;
}

export interface ExamRecord {
  draft: string;
  submitted?: number;
  checks?: number[];
}

export interface FicheRecord {
  read?: number;
  mastered?: boolean;
}

export type SessionType = 'qcm' | 'cartes' | 'express' | 'examen' | 'exercice' | 'redaction';

export interface SessionRecord {
  id: string;
  type: SessionType;
  at: number;
  label: string;
  score?: number;
  total?: number;
}

export interface State {
  v: 1;
  fiches: Record<string, FicheRecord>;
  qcm: Record<string, QcmRecord>;
  cards: Record<string, CardRecord>;
  exercises: Record<string, ExerciseRecord>;
  exams: Record<string, ExamRecord>;
  sessions: SessionRecord[];
}

const KEY = 'devoir-economie:v1';

export function emptyState(): State {
  return { v: 1, fiches: {}, qcm: {}, cards: {}, exercises: {}, exams: {}, sessions: [] };
}

function sanitize(raw: unknown): State {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<State>;
  return {
    v: 1,
    fiches: r.fiches && typeof r.fiches === 'object' ? r.fiches : {},
    qcm: r.qcm && typeof r.qcm === 'object' ? r.qcm : {},
    cards: r.cards && typeof r.cards === 'object' ? r.cards : {},
    exercises: r.exercises && typeof r.exercises === 'object' ? r.exercises : {},
    exams: r.exams && typeof r.exams === 'object' ? r.exams : {},
    sessions: Array.isArray(r.sessions) ? r.sessions : [],
  };
}

function load(): State {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? sanitize(JSON.parse(raw)) : emptyState();
  } catch {
    return emptyState();
  }
}

let state: State = typeof window === 'undefined' ? emptyState() : load();
const listeners = new Set<() => void>();
let saveFailed = false;

function persist(): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
    saveFailed = false;
  } catch {
    saveFailed = true;
  }
}

function emit(): void {
  listeners.forEach((l) => l());
}

export function getState(): State {
  return state;
}

export function storageAvailable(): boolean {
  return !saveFailed;
}

export function setState(next: State): void {
  state = next;
  persist();
  emit();
}

export function update(fn: (s: State) => State): void {
  setState(fn(state));
}

function subscribe(cb: () => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

if (typeof window !== 'undefined') {
  // Synchronise plusieurs onglets ouverts.
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      state = load();
      emit();
    }
  });
}

export function useProgress(): State {
  return useSyncExternalStore(subscribe, getState, getState);
}

// ——— Actions ———

export function markFicheRead(id: string): void {
  if (state.fiches[id]?.read) return;
  update((s) => ({ ...s, fiches: { ...s.fiches, [id]: { ...s.fiches[id], read: Date.now() } } }));
}

export function toggleFicheMastered(id: string): void {
  update((s) => {
    const cur = s.fiches[id] ?? {};
    return { ...s, fiches: { ...s.fiches, [id]: { ...cur, read: cur.read ?? Date.now(), mastered: !cur.mastered } } };
  });
}

export function recordQcm(id: string, correct: boolean): void {
  update((s) => {
    const cur = s.qcm[id] ?? { seen: 0, correct: 0, last: 0 as const, at: 0 };
    return {
      ...s,
      qcm: {
        ...s.qcm,
        [id]: { seen: cur.seen + 1, correct: cur.correct + (correct ? 1 : 0), last: correct ? 1 : 0, at: Date.now() },
      },
    };
  });
}

export function recordCard(id: string, known: boolean): void {
  update((s) => {
    const cur = s.cards[id];
    let box: number;
    if (!cur) box = known ? 2 : 1;
    else box = known ? Math.min(cur.box + 1, 5) : 1;
    return {
      ...s,
      cards: { ...s.cards, [id]: { box, seen: (cur?.seen ?? 0) + 1, last: known ? 1 : 0, at: Date.now() } },
    };
  });
}

export function recordExercise(id: string, solved: boolean): void {
  update((s) => {
    const cur = s.exercises[id] ?? { attempts: 0, solved: 0, at: 0 };
    return {
      ...s,
      exercises: { ...s.exercises, [id]: { attempts: cur.attempts + 1, solved: cur.solved + (solved ? 1 : 0), at: Date.now() } },
    };
  });
}

export function saveExamDraft(id: string, draft: string): void {
  update((s) => ({ ...s, exams: { ...s.exams, [id]: { ...s.exams[id], draft } } }));
}

export function submitExam(id: string): void {
  update((s) => ({ ...s, exams: { ...s.exams, [id]: { ...s.exams[id], draft: s.exams[id]?.draft ?? '', submitted: Date.now() } } }));
}

export function setExamChecks(id: string, checks: number[]): void {
  update((s) => ({ ...s, exams: { ...s.exams, [id]: { ...s.exams[id], draft: s.exams[id]?.draft ?? '', checks } } }));
}

export function addSession(rec: Omit<SessionRecord, 'id' | 'at'>): void {
  update((s) => ({
    ...s,
    sessions: [{ ...rec, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, at: Date.now() }, ...s.sessions].slice(0, 200),
  }));
}

export function resetProgress(): void {
  setState(emptyState());
}

export function exportProgress(): string {
  return JSON.stringify(state);
}

export function importProgress(json: string): boolean {
  try {
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || parsed.v !== 1) return false;
    setState(sanitize(parsed));
    return true;
  } catch {
    return false;
  }
}
