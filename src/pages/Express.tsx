import { useMemo, useState } from 'react';
import { cards } from '../data/flashcards';
import { qcms } from '../data/qcm';
import { ficheById, fiches } from '../data/fiches';
import type { Fiche, Flashcard, Qcm } from '../data/types';
import { Link } from '../lib/router';
import { addSession, getState } from '../lib/store';
import { allMastery, weakNotions } from '../lib/mastery';
import { orderCards, pickQuestions } from '../lib/select';
import { containsAny } from '../lib/text';
import { shuffle } from '../lib/random';
import { PageHead } from '../components/ui';
import { Inline } from '../components/Rich';
import { Icon } from '../components/Icon';
import { CardSession } from './Flashcards';
import { QuizRunner, type QuizResult } from './Quiz';

// Révision express (10 à 15 minutes) : rappel des erreurs, 5 cartes, 5 QCM, une question ouverte.

interface Plan {
  reminders: Fiche[];
  cards: Flashcard[];
  questions: Qcm[];
  open: Fiche;
}

function buildPlan(): Plan {
  const state = getState();
  const all = allMastery(state);
  const weak = weakNotions(all);
  const reminders = weak.filter((m) => m.status === 'review').slice(0, 3).map((m) => ficheById[m.id]);
  const focus = new Set(weak.slice(0, 8).map((m) => m.id));
  const focusCards = orderCards(cards.filter((c) => focus.has(c.notion)), state);
  const otherCards = orderCards(cards.filter((c) => !focus.has(c.notion)), state);
  const chosenCards = [...focusCards, ...otherCards].slice(0, 5);
  const focusQ = pickQuestions(qcms.filter((q) => focus.has(q.notion)), 3, state);
  const restQ = pickQuestions(qcms.filter((q) => !focusQ.includes(q)), 5 - focusQ.length, state);
  const questions = shuffle([...focusQ, ...restQ]);
  const openCandidates = weak.slice(0, 5).map((m) => ficheById[m.id]);
  const open = openCandidates.length ? openCandidates[Math.floor(Math.random() * openCandidates.length)] : fiches[Math.floor(Math.random() * fiches.length)];
  return { reminders, cards: chosenCards, questions, open };
}

type Step = 'intro' | 'rappel' | 'cartes' | 'qcm' | 'ouverte' | 'bilan';
const STEPS: { id: Step; label: string }[] = [
  { id: 'rappel', label: 'Rappel' },
  { id: 'cartes', label: 'Cartes' },
  { id: 'qcm', label: 'QCM' },
  { id: 'ouverte', label: 'Question' },
];

export function ExpressPage() {
  const [plan, setPlan] = useState<Plan>(() => buildPlan());
  const [step, setStep] = useState<Step>('intro');
  const [cardScore, setCardScore] = useState<[number, number]>([0, 0]);
  const [quiz, setQuiz] = useState<QuizResult[]>([]);
  const [openHits, setOpenHits] = useState<[number, number] | null>(null);
  const go = (s: Step) => {
    setStep(s);
    window.scrollTo(0, 0);
  };

  const stepIndex = STEPS.findIndex((s) => s.id === step);

  if (step === 'intro') {
    return (
      <div className="reading focus">
        <PageHead title="Révision express" sub="Une session courte, construite à partir de tes erreurs et des notions que tu n’as pas encore travaillées." />
        <ol className="path path-static">
          <li>
            <span className="path-num">1</span>
            <span className="path-body">
              <span className="path-label">Rappel de tes erreurs</span>
              <span className="path-detail">{plan.reminders.length ? `${plan.reminders.length} notion${plan.reminders.length > 1 ? 's' : ''} à relire` : 'Aucune erreur enregistrée pour l’instant'}</span>
            </span>
          </li>
          <li>
            <span className="path-num">2</span>
            <span className="path-body">
              <span className="path-label">5 flashcards</span>
              <span className="path-detail">Environ 3 minutes</span>
            </span>
          </li>
          <li>
            <span className="path-num">3</span>
            <span className="path-body">
              <span className="path-label">5 questions de QCM</span>
              <span className="path-detail">Environ 4 minutes, avec correction</span>
            </span>
          </li>
          <li>
            <span className="path-num">4</span>
            <span className="path-body">
              <span className="path-label">Une question de cours à rédiger</span>
              <span className="path-detail">{plan.open.title}</span>
            </span>
          </li>
        </ol>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => go(plan.reminders.length ? 'rappel' : 'cartes')}>
            Commencer
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => setPlan(buildPlan())}>
            <Icon name="refresh" size={18} /> Autre tirage
          </button>
        </div>
      </div>
    );
  }

  const header = (
    <div className="express-steps" aria-label="Étapes de la session">
      {STEPS.map((s, i) => (
        <span key={s.id} className="express-step" data-state={i < stepIndex ? 'done' : i === stepIndex ? 'current' : undefined}>
          {s.label}
        </span>
      ))}
    </div>
  );

  if (step === 'rappel') {
    return (
      <div className="reading focus">
        {header}
        <h1 className="page-title page-title-sm">Rappel de tes erreurs</h1>
        <p className="page-sub">Relis l’essentiel de ces notions avant de t’entraîner.</p>
        <div className="stack">
          {plan.reminders.map((f) => (
            <section key={f.id} className="panel">
              <h2 className="panel-title">{f.title}</h2>
              <ul>
                {f.retenir.map((r) => (
                  <li key={r}>
                    <Inline text={r} />
                  </li>
                ))}
              </ul>
              <Link to={`/cours/${f.chapter}/${f.id}`} className="text-link">
                Ouvrir la fiche complète
              </Link>
            </section>
          ))}
        </div>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => go('cartes')}>
            Passer aux flashcards
          </button>
        </div>
      </div>
    );
  }

  if (step === 'cartes') {
    return (
      <div className="reading focus">
        {header}
        <CardSession
          embedded
          cards={plan.cards}
          label="Révision express"
          onDone={(known, total) => {
            setCardScore([known, total]);
            go('qcm');
          }}
        />
      </div>
    );
  }

  if (step === 'qcm') {
    return (
      <div className="reading focus">
        {header}
        <QuizRunner
          questions={plan.questions}
          allowFollowUps={false}
          onFinish={(res) => {
            setQuiz(res);
            go('ouverte');
          }}
        />
      </div>
    );
  }

  if (step === 'ouverte') {
    return (
      <div className="reading focus">
        {header}
        <OpenQuestion
          fiche={plan.open}
          onDone={(hit, total) => {
            setOpenHits([hit, total]);
            const right = quiz.filter((r) => r.correct).length;
            addSession({ type: 'express', label: 'Révision express', score: right + cardScore[0], total: quiz.length + cardScore[1] });
            go('bilan');
          }}
        />
      </div>
    );
  }

  const right = quiz.filter((r) => r.correct).length;
  const missed = [...new Set(quiz.filter((r) => !r.correct).map((r) => qcms.find((q) => q.id === r.id)!.notion))];
  return (
    <div className="reading focus">
      <PageHead title="Session terminée" sub="Voici ton bilan. Les erreurs de cette session reviendront dans les prochaines." />
      <div className="bilan">
        <div className="bilan-item">
          <span className="stat-mid tnum">
            {cardScore[0]}/{cardScore[1]}
          </span>
          <span className="muted">flashcards sues</span>
        </div>
        <div className="bilan-item">
          <span className="stat-mid tnum">
            {right}/{quiz.length}
          </span>
          <span className="muted">bonnes réponses au QCM</span>
        </div>
        <div className="bilan-item">
          <span className="stat-mid tnum">{openHits ? `${openHits[0]}/${openHits[1]}` : '—'}</span>
          <span className="muted">mots-clés dans ta réponse</span>
        </div>
      </div>
      {missed.length > 0 && (
        <section>
          <h2 className="section-title">À relire</h2>
          <div className="list">
            {missed.map((n) => (
              <Link key={n} to={`/cours/${ficheById[n].chapter}/${n}`} className="row">
                <span className="row-body">
                  <span className="row-title">{ficheById[n].title}</span>
                  <span className="row-sub">{ficheById[n].summary}</span>
                </span>
                <Icon name="right" size={18} className="chev" />
              </Link>
            ))}
          </div>
        </section>
      )}
      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setPlan(buildPlan());
            setQuiz([]);
            setOpenHits(null);
            go('intro');
          }}
        >
          Nouvelle session express
        </button>
        <Link to="/" className="btn btn-secondary">
          Accueil
        </Link>
      </div>
    </div>
  );
}

function OpenQuestion({ fiche, onDone }: { fiche: Fiche; onDone: (hit: number, total: number) => void }) {
  const [text, setText] = useState('');
  const [shown, setShown] = useState(false);
  const hits = useMemo(() => fiche.question.keywords.map((k) => ({ label: k.split('|')[0], hit: containsAny(text, k.split('|')) })), [fiche, text]);
  const hitCount = hits.filter((h) => h.hit).length;
  return (
    <div className="writer">
      <div className="writer-q">
        <span className="writer-kicker">
          <span>Question de cours</span>
          <span>{fiche.title}</span>
        </span>
        <h2 className="writer-prompt">{fiche.question.q}</h2>
        <p className="muted small">Réponds en quelques phrases ou en liste structurée, puis compare avec les éléments attendus.</p>
      </div>
      <textarea className="answer answer-short" value={text} onChange={(e) => setText(e.target.value)} rows={7} placeholder="Ta réponse…" aria-label="Ta réponse" />
      {!shown ? (
        <div className="writer-bar">
          <span />
          <button type="button" className="btn btn-primary" onClick={() => setShown(true)}>
            Voir les éléments attendus
          </button>
        </div>
      ) : (
        <div className="correction-panel">
          <section className="panel">
            <h3 className="panel-title">Mots-clés repérés</h3>
            <p className="muted small">
              {hitCount} sur {hits.length}. Repère indicatif, qui ne juge pas la qualité du raisonnement.
            </p>
            <div className="kw-list">
              {hits.map((h) => (
                <span key={h.label} className={`kw ${h.hit ? 'hit' : ''}`}>
                  {h.hit ? <Icon name="check" size={13} /> : null}
                  {h.label}
                </span>
              ))}
            </div>
          </section>
          <section className="panel">
            <h3 className="panel-title">Éléments de réponse attendus</h3>
            <ul>
              {fiche.question.elements.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={() => onDone(hitCount, hits.length)}>
              Terminer la session
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
