import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { chapterById, isChapterId } from '../data/chapters';
import { qcms } from '../data/qcm';
import { ficheById } from '../data/fiches';
import type { Level, Qcm } from '../data/types';
import { Link, useRoute } from '../lib/router';
import { addSession, getState, recordQcm } from '../lib/store';
import { followUp, pickQuestions } from '../lib/select';
import { shuffle } from '../lib/random';
import { Meter, PageHead } from '../components/ui';
import { Icon } from '../components/Icon';
import { Inline } from '../components/Rich';

const LEVEL_LABEL: Record<Level, string> = { 1: 'Facile', 2: 'Intermédiaire', 3: 'Difficile' };
const KEYS = ['A', 'B', 'C', 'D'];

export interface QuizResult {
  id: string;
  correct: boolean;
  followUp: boolean;
}

interface Item {
  q: Qcm;
  order: number[];
  followUp: boolean;
}

export function QuizRunner({
  questions,
  onFinish,
  allowFollowUps = true,
  maxFollowUps = 4,
}: {
  questions: Qcm[];
  onFinish: (results: QuizResult[]) => void;
  allowFollowUps?: boolean;
  maxFollowUps?: number;
}) {
  const [items, setItems] = useState<Item[]>(() => questions.map((q) => ({ q, order: shuffle([0, 1, 2, 3]), followUp: false })));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<QuizResult[]>([]);
  const used = useRef(0);
  const nextRef = useRef<HTMLButtonElement>(null);
  const item = items[pos];

  const choose = useCallback(
    (displayIdx: number) => {
      if (picked !== null || !item) return;
      const original = item.order[displayIdx];
      const correct = original === 0;
      setPicked(displayIdx);
      recordQcm(item.q.id, correct);
      setResults((r) => [...r, { id: item.q.id, correct, followUp: item.followUp }]);
      if (!correct && allowFollowUps && used.current < maxFollowUps) {
        const exclude = new Set(items.map((it) => it.q.id));
        const extra = followUp(qcms, item.q.notion, exclude, getState());
        if (extra) {
          used.current += 1;
          setItems((list) => {
            const copy = list.slice();
            copy.splice(Math.min(pos + 3, copy.length), 0, { q: extra, order: shuffle([0, 1, 2, 3]), followUp: true });
            return copy;
          });
        }
      }
    },
    [allowFollowUps, item, items, maxFollowUps, picked, pos],
  );

  const next = useCallback(() => {
    if (picked === null) return;
    if (pos + 1 >= items.length) {
      onFinish(results);
      return;
    }
    setPos((p) => p + 1);
    setPicked(null);
  }, [items.length, onFinish, picked, pos, results]);

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus({ preventScroll: true });
  }, [picked]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') return;
      const k = e.key.toUpperCase();
      const idx = ['1', '2', '3', '4'].indexOf(k) >= 0 ? ['1', '2', '3', '4'].indexOf(k) : KEYS.indexOf(k);
      if (picked === null && idx >= 0) choose(idx);
      else if (picked !== null && e.key === 'Enter' && document.activeElement !== nextRef.current) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choose, next, picked]);

  if (!item) return null;
  const { q, order } = item;
  const correctDisplay = order.indexOf(0);
  const isRight = picked !== null && order[picked] === 0;
  const fiche = ficheById[q.notion];

  return (
    <div className="quiz">
      <div className="quiz-top">
        <span className="tnum">
          Question {pos + 1} sur {items.length}
        </span>
        <span className="quiz-tags">
          {item.followUp && <span className="tag tag-accent">Relance sur la même notion</span>}
          <span className="tag">{LEVEL_LABEL[q.level]}</span>
        </span>
      </div>
      <Meter value={pos / items.length} label="Avancement" />
      <p className="quiz-notion">{fiche?.title}</p>
      <h2 className="question">{q.q}</h2>
      <div className="options" role="list">
        {order.map((orig, i) => {
          let state: string | undefined;
          if (picked !== null) {
            if (orig === 0) state = 'correct';
            else if (i === picked) state = 'wrong';
            else state = 'dim';
          }
          const why = orig > 0 ? q.why?.[orig - 1] : null;
          return (
            <button key={orig} type="button" role="listitem" className="option" data-state={state} onClick={() => choose(i)} disabled={picked !== null}>
              <span className="key" aria-hidden="true">
                {state === 'correct' ? <Icon name="check" size={15} /> : state === 'wrong' ? <Icon name="x" size={15} /> : KEYS[i]}
              </span>
              <span className="option-body">
                <span>{q.options[orig]}</span>
                {picked !== null && why && state !== 'correct' && <span className="why">{why}</span>}
              </span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`feedback ${isRight ? 'ok' : 'ko'}`} role="status">
          <p className="feedback-title">{isRight ? 'Bonne réponse' : `Réponse incorrecte. La bonne réponse était ${KEYS[correctDisplay]}.`}</p>
          <p>
            <Inline text={q.explain} />
          </p>
          {!isRight && fiche && (
            <p className="feedback-link">
              <Link to={`/cours/${fiche.chapter}/${fiche.id}`} className="text-link">
                Revoir la fiche « {fiche.title} »
              </Link>
              {allowFollowUps && ' — une autre question sur cette notion va revenir dans la session.'}
            </p>
          )}
          <button ref={nextRef} type="button" className="btn btn-primary" onClick={next}>
            {pos + 1 >= items.length ? 'Voir mon score' : 'Question suivante'}
          </button>
        </div>
      )}
    </div>
  );
}

export function QuizResults({ results, onRetry, onRestart, title }: { results: QuizResult[]; onRetry?: (ids: string[]) => void; onRestart: () => void; title: string }) {
  const total = results.length;
  const right = results.filter((r) => r.correct).length;
  const pct = total ? Math.round((right / total) * 100) : 0;
  const wrongIds = [...new Set(results.filter((r) => !r.correct).map((r) => r.id))];
  const verdict = pct >= 80 ? 'Très bon niveau : tu peux passer à la rédaction.' : pct >= 50 ? 'Les bases sont là. Revois les fiches des questions manquées.' : 'Reprends les fiches concernées avant une nouvelle session.';
  return (
    <div className="reading">
      <PageHead title="Résultat" sub={title} />
      <section className="panel result">
        <span className="stat-big tnum">
          {pct}
          <small>%</small>
        </span>
        <span className="stat-caption tnum">
          {right} bonne{right > 1 ? 's' : ''} réponse{right > 1 ? 's' : ''} sur {total}
        </span>
        <p className="result-verdict">{verdict}</p>
      </section>
      <section>
        <h2 className="section-title">Le détail</h2>
        <div className="list">
          {results.map((r, i) => {
            const q = qcms.find((x) => x.id === r.id)!;
            const f = ficheById[q.notion];
            return (
              <Link key={`${r.id}-${i}`} to={`/cours/${f.chapter}/${f.id}`} className="row">
                <span className={`result-mark ${r.correct ? 'ok' : 'ko'}`} aria-label={r.correct ? 'Juste' : 'Faux'}>
                  <Icon name={r.correct ? 'check' : 'x'} size={14} />
                </span>
                <span className="row-body">
                  <span className="row-title">{q.q}</span>
                  <span className="row-sub">
                    {f.title}
                    {r.followUp ? ' (relance)' : ''}
                  </span>
                </span>
                <Icon name="right" size={18} className="chev" />
              </Link>
            );
          })}
        </div>
      </section>
      <div className="actions">
        {onRetry && wrongIds.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={() => onRetry(wrongIds)}>
            Refaire mes {wrongIds.length} erreur{wrongIds.length > 1 ? 's' : ''}
          </button>
        )}
        <button type="button" className={`btn ${onRetry && wrongIds.length > 0 ? 'btn-secondary' : 'btn-primary'}`} onClick={onRestart}>
          Nouvelle session
        </button>
        <Link to="/entrainement" className="btn btn-secondary">
          Changer de réglages
        </Link>
      </div>
    </div>
  );
}

function buildPool(query: URLSearchParams): { pool: Qcm[]; n: number; title: string } {
  const ch = query.get('ch');
  const notion = query.get('notion');
  const lvl = Number(query.get('lvl') ?? 0);
  const mode = query.get('mode');
  const n = Math.max(1, Math.min(60, Number(query.get('n') ?? 10) || 10));
  const state = getState();
  let pool = qcms;
  let title = 'Tout le programme';
  if (mode === 'erreurs') {
    pool = qcms.filter((q) => state.qcm[q.id]?.last === 0);
    title = 'Mes erreurs à corriger';
  }
  if (isChapterId(ch ?? undefined)) {
    pool = pool.filter((q) => q.chapter === ch);
    title = chapterById[ch as keyof typeof chapterById].title;
  }
  if (notion && ficheById[notion]) {
    pool = pool.filter((q) => q.notion === notion);
    title = ficheById[notion].title;
  }
  if (lvl >= 1 && lvl <= 3) {
    pool = pool.filter((q) => q.level === lvl);
    title += ` — niveau ${LEVEL_LABEL[lvl as Level].toLowerCase()}`;
  }
  return { pool, n, title };
}

export function QuizPage() {
  const { query } = useRoute();
  const key = query.toString();
  return <QuizSession key={key} query={query} />;
}

function QuizSession({ query }: { query: URLSearchParams }) {
  const { pool, n, title } = useMemo(() => buildPool(query), [query]);
  const [round, setRound] = useState(0);
  const [questions, setQuestions] = useState<Qcm[]>(() => pickQuestions(pool, n, getState()));
  const [results, setResults] = useState<QuizResult[] | null>(null);

  const finish = (res: QuizResult[]) => {
    const right = res.filter((r) => r.correct).length;
    addSession({ type: 'qcm', label: `QCM : ${title}`, score: right, total: res.length });
    setResults(res);
    window.scrollTo(0, 0);
  };

  if (!questions.length) {
    return (
      <div className="reading">
        <PageHead back={{ to: '/entrainement', label: 'Entraînement' }} title="Aucune question" sub={query.get('mode') === 'erreurs' ? 'Tu n’as aucune erreur en attente : toutes tes dernières réponses sont justes.' : 'Aucune question ne correspond à ces réglages.'} />
        <Link to="/entrainement" className="btn btn-primary">
          Changer de réglages
        </Link>
      </div>
    );
  }

  if (results) {
    return (
      <QuizResults
        title={title}
        results={results}
        onRetry={(ids) => {
          setQuestions(shuffle(qcms.filter((q) => ids.includes(q.id))));
          setResults(null);
          setRound((r) => r + 1);
        }}
        onRestart={() => {
          setQuestions(pickQuestions(pool, n, getState()));
          setResults(null);
          setRound((r) => r + 1);
        }}
      />
    );
  }

  return (
    <div className="reading focus">
      <div className="session-top">
        <Link to="/entrainement" className="link-button">
          <Icon name="left" size={16} /> Quitter
        </Link>
        <span className="muted">{title}</span>
      </div>
      <QuizRunner key={round} questions={questions} onFinish={finish} />
    </div>
  );
}
