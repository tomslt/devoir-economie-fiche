import { useEffect, useMemo, useRef, useState } from 'react';
import { chapterById, chapters, isChapterId } from '../data/chapters';
import { examQuestionById, examQuestions, sujetById, sujets } from '../data/examens';
import { ficheById } from '../data/fiches';
import type { ExamQuestion } from '../data/types';
import { Link, navigate, useRoute } from '../lib/router';
import { addSession, saveExamDraft, setExamChecks, submitExam, useProgress } from '../lib/store';
import { containsAny, wordCount } from '../lib/text';
import { smart } from '../lib/format';
import { PageHead, Segmented } from '../components/ui';
import { Rich } from '../components/Rich';
import { Icon } from '../components/Icon';
import { NotFound } from './NotFound';

// ——— Rédaction d’une question, avec correction et auto-évaluation ———

export function QuestionWriter({ q, index, onSubmitted }: { q: ExamQuestion; index?: number; onSubmitted?: () => void }) {
  const state = useProgress();
  const rec = state.exams[q.id];
  const [text, setText] = useState(rec?.draft ?? '');
  const [revealed, setRevealed] = useState(!!rec?.submitted);
  const checks = rec?.checks ?? [];
  const correctionRef = useRef<HTMLDivElement>(null);

  // Sauvegarde automatique du brouillon.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (text !== (rec?.draft ?? '')) saveExamDraft(q.id, text);
    }, 400);
    return () => window.clearTimeout(t);
  }, [text, q.id, rec?.draft]);

  const hits = useMemo(() => q.keywords.map((k) => ({ k, hit: containsAny(text, k.variants) })), [q.keywords, text]);
  const hitCount = hits.filter((h) => h.hit).length;
  const maxPoints = q.grille.reduce((s, g) => s + g.points, 0);
  const selfScore = q.grille.reduce((s, g, i) => s + (checks.includes(i) ? g.points : 0), 0);
  const words = wordCount(text);

  const submit = () => {
    saveExamDraft(q.id, text);
    submitExam(q.id);
    setRevealed(true);
    onSubmitted?.();
    window.setTimeout(() => correctionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const toggleCheck = (i: number) => {
    const next = checks.includes(i) ? checks.filter((c) => c !== i) : [...checks, i];
    setExamChecks(q.id, next);
  };

  return (
    <div className="writer">
      <div className="writer-q">
        <span className="writer-kicker">
          {index !== undefined && <span>Question {index + 1}</span>}
          <span>{chapterById[q.chapter].title}</span>
        </span>
        <h2 className="writer-prompt">{q.prompt}</h2>
        {q.context && <p className="writer-context">{q.context}</p>}
        <p className="muted small">Temps conseillé : environ {q.minutes} minutes. Structure ta réponse : introduction courte, développement en parties, conclusion.</p>
      </div>

      <label htmlFor={`answer-${q.id}`} className="sr-only">
        Ta réponse
      </label>
      <textarea
        id={`answer-${q.id}`}
        className="answer"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Rédige ta réponse ici. Elle est enregistrée automatiquement sur cet appareil."
        rows={12}
      />
      <div className="writer-bar">
        <span className="muted tnum small">{words} mot{words > 1 ? 's' : ''}</span>
        {!revealed ? (
          <button type="button" className="btn btn-primary" onClick={submit}>
            Valider et voir la correction
          </button>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={() => setRevealed(false)}>
            Masquer la correction
          </button>
        )}
      </div>

      {revealed && (
        <div className="correction-panel" ref={correctionRef}>
          <section className="panel">
            <h3 className="panel-title">Mots-clés repérés dans ta copie</h3>
            <p className="muted small">
              {hitCount} sur {q.keywords.length}. Repère indicatif : il vérifie la présence du vocabulaire attendu, pas la qualité de ton raisonnement.
            </p>
            <div className="kw-list">
              {hits.map(({ k, hit }) => (
                <span key={k.label} className={`kw ${hit ? 'hit' : ''}`}>
                  {hit ? <Icon name="check" size={13} /> : null}
                  {k.label}
                </span>
              ))}
            </div>
          </section>

          <section className="panel">
            <h3 className="panel-title">Proposition de réponse</h3>
            <Rich text={q.model} />
          </section>

          <div className="correction-grid">
            <section className="panel">
              <h3 className="panel-title">Notions indispensables</h3>
              <ul className="plain-list">
                {q.notions.map((n) => (
                  <li key={n}>
                    <Link to={`/cours/${ficheById[n].chapter}/${n}`} className="text-link">
                      {ficheById[n].title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h3 className="panel-title">Mécanismes à expliquer</h3>
              <ul>
                {q.mecanismes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h3 className="panel-title">Exemples à mobiliser</h3>
              <ul>
                {q.exemples.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
            <section className="panel panel-warn">
              <h3 className="panel-title">Oublis fréquents</h3>
              <ul>
                {q.oublis.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="panel">
            <h3 className="panel-title">Grille d’auto-évaluation</h3>
            <p className="muted small">Compare ta copie à la proposition et coche honnêtement ce que tu as réellement traité.</p>
            <div className="grille">
              {q.grille.map((g, i) => (
                <label key={g.critere} className="grille-row">
                  <input type="checkbox" checked={checks.includes(i)} onChange={() => toggleCheck(i)} />
                  <span>{g.critere}</span>
                  <span className="tnum muted">{smart(g.points, 1)} pt</span>
                </label>
              ))}
            </div>
            <p className="grille-total tnum">
              Auto-évaluation : <b>{smart(selfScore, 1)}</b> / {smart(maxPoints, 1)}
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

// ——— Accueil du mode examen ———

const TIMERS = [
  { value: 0, label: 'Sans chrono' },
  { value: 45, label: '45 min' },
  { value: 60, label: '1 h' },
  { value: 90, label: '1 h 30' },
];

export function ExamHome() {
  const state = useProgress();
  const { query } = useRoute();
  const chFilter = query.get('ch');
  const [timer, setTimer] = useState(60);
  const qsByChapter = chapters.map((c) => ({ c, list: examQuestions.filter((q) => q.chapter === c.id) }));
  const shown = isChapterId(chFilter ?? undefined) ? qsByChapter.filter((g) => g.c.id === chFilter) : qsByChapter;

  return (
    <>
      <PageHead
        title="Mode examen"
        sub="Chaque sujet blanc reprend la structure annoncée par ton professeur : une question sur les grands auteurs, une sur le financement, une sur les crises économiques et financières."
      />
      <section className="panel setup">
        <Segmented<number> label="Chronomètre" value={timer} onChange={setTimer} options={TIMERS} />
        <p className="muted small">La durée réelle du devoir n’est pas précisée dans les consignes : choisis celle qui te met en condition.</p>
      </section>

      <section aria-labelledby="sujets-title">
        <h2 id="sujets-title" className="section-title">
          Sujets blancs
        </h2>
        <div className="sujets">
          {sujets.map((s) => {
            const done = s.questions.filter((id) => state.exams[id]?.submitted).length;
            return (
              <article key={s.id} className="sujet-card">
                <div className="sujet-head">
                  <h3>{s.title}</h3>
                  <span className="muted tnum small">{done} / 3 rédigées</span>
                </div>
                <ol className="sujet-qs">
                  {s.questions.map((id) => (
                    <li key={id}>{examQuestionById[id].title}</li>
                  ))}
                </ol>
                <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/examen/sujet/${s.id}?timer=${timer}`)}>
                  {done > 0 ? 'Reprendre ce sujet' : 'Commencer ce sujet'}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="unit-title">
        <h2 id="unit-title" className="section-title">
          S’entraîner question par question
        </h2>
        {chFilter && isChapterId(chFilter) && (
          <p className="muted small">
            Filtré sur : {chapterById[chFilter].title}.{' '}
            <Link to="/examen" className="text-link">
              Tout afficher
            </Link>
          </p>
        )}
        {shown.map(({ c, list }) => (
          <div key={c.id} className="unit-group">
            <h3 className="group-title">{c.title}</h3>
            <div className="list">
              {list.map((q) => {
                const rec = state.exams[q.id];
                return (
                  <Link key={q.id} to={`/examen/question/${q.id}`} className="row">
                    <span className={`row-icon ${rec?.submitted ? 'is-done' : ''}`}>
                      <Icon name={rec?.submitted ? 'check' : 'pen'} size={18} />
                    </span>
                    <span className="row-body">
                      <span className="row-title">{q.title}</span>
                      <span className="row-sub">{q.prompt}</span>
                    </span>
                    <Icon name="right" size={18} className="chev" />
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

// ——— Session d’examen blanc ———

function formatClock(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(sec).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function ExamSession({ id }: { id: string }) {
  const { query } = useRoute();
  const state = useProgress();
  const s = sujetById[id];
  const minutes = Number(query.get('timer') ?? 0) || 0;
  const [start] = useState(() => Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [active, setActive] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!minutes || finished) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [minutes, finished]);

  if (!s) return <NotFound />;
  const qs = s.questions.map((qid) => examQuestionById[qid]);
  const remaining = minutes * 60000 - (now - start);
  const over = minutes > 0 && remaining <= 0;

  const scores = qs.map((q) => {
    const checks = state.exams[q.id]?.checks ?? [];
    return { q, got: q.grille.reduce((a, g, i) => a + (checks.includes(i) ? g.points : 0), 0), max: q.grille.reduce((a, g) => a + g.points, 0) };
  });
  const total = scores.reduce((a, x) => a + x.got, 0);

  const finish = () => {
    setFinished(true);
    addSession({ type: 'examen', label: `Examen blanc : ${s.title}`, score: Math.round(total * 10) / 10, total: 20 });
    window.scrollTo(0, 0);
  };

  if (finished) {
    return (
      <div className="reading">
        <PageHead back={{ to: '/examen', label: 'Mode examen' }} title={`${s.title} terminé`} sub="Ton auto-évaluation, question par question. Elle repose sur les grilles que tu as cochées." />
        <section className="panel result">
          <span className="stat-big tnum">
            {smart(total, 1)}
            <small> / 20</small>
          </span>
          <span className="stat-caption">auto-évaluation indicative</span>
        </section>
        <div className="list">
          {scores.map(({ q, got, max }, i) => (
            <button key={q.id} type="button" className="row row-button" onClick={() => { setFinished(false); setActive(i); }}>
              <span className="row-body">
                <span className="row-title">
                  Question {i + 1} : {q.title}
                </span>
                <span className="row-sub">{state.exams[q.id]?.submitted ? 'Rédigée et corrigée' : 'Non rédigée'}</span>
              </span>
              <span className="tnum">
                {smart(got, 1)} / {smart(max, 1)}
              </span>
            </button>
          ))}
        </div>
        <div className="actions">
          <Link to="/examen" className="btn btn-primary">
            Choisir un autre sujet
          </Link>
          <Link to="/a-revoir" className="btn btn-secondary">
            Voir mes notions à revoir
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="exam reading">
      <div className="exam-bar">
        <Link to="/examen" className="link-button">
          <Icon name="left" size={16} /> Quitter
        </Link>
        <h1 className="exam-title">{s.title}</h1>
        {minutes > 0 ? (
          <span className={`timer tnum ${over ? 'is-over' : remaining < 5 * 60000 ? 'is-low' : ''}`} role="timer" aria-live="off">
            <Icon name="clock" size={16} /> {over ? 'Temps écoulé' : formatClock(remaining)}
          </span>
        ) : (
          <span className="muted small">Sans chrono</span>
        )}
      </div>
      <div className="exam-tabs" role="tablist" aria-label="Questions du sujet">
        {qs.map((q, i) => (
          <button key={q.id} type="button" role="tab" aria-selected={i === active} className="exam-tab" onClick={() => setActive(i)}>
            <span className="tnum">Q{i + 1}</span>
            {state.exams[q.id]?.submitted && <Icon name="check" size={14} />}
          </button>
        ))}
      </div>
      {over && <p className="note note-divergence">Le temps prévu est écoulé. Tu peux terminer, mais note ce dépassement : le jour du devoir, il faudra aller plus vite.</p>}
      <QuestionWriter key={qs[active].id} q={qs[active]} index={active} />
      <div className="exam-nav">
        {active > 0 ? (
          <button type="button" className="btn btn-secondary" onClick={() => { setActive(active - 1); window.scrollTo(0, 0); }}>
            <Icon name="left" size={16} /> Question précédente
          </button>
        ) : (
          <span />
        )}
        {active < qs.length - 1 ? (
          <button type="button" className="btn btn-primary" onClick={() => { setActive(active + 1); window.scrollTo(0, 0); }}>
            Question suivante <Icon name="right" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={finish}>
            Terminer le sujet
          </button>
        )}
      </div>
    </div>
  );
}

export function ExamQuestionPage({ id }: { id: string }) {
  const q = examQuestionById[id];
  if (!q) return <NotFound />;
  return (
    <div className="reading focus">
      <PageHead back={{ to: '/examen', label: 'Mode examen' }} title={q.title} />
      <QuestionWriter q={q} onSubmitted={() => addSession({ type: 'redaction', label: `Rédaction : ${q.title}` })} />
    </div>
  );
}
