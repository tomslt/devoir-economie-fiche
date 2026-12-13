import { useEffect, useMemo, useState } from 'react';
import { chapterById, chapters, isChapterId } from '../data/chapters';
import { ficheById, fichesOf } from '../data/fiches';
import { syntheseById, synthesesOf } from '../data/syntheses';
import { qcmsOf } from '../data/qcm';
import { cardsOf } from '../data/flashcards';
import { examQuestions } from '../data/examens';
import { exercices } from '../data/exercices';
import type { ChapterId } from '../data/types';
import { Link } from '../lib/router';
import { markFicheRead, toggleFicheMastered, useProgress, type State } from '../lib/store';
import { allMastery, chapterProgress, notionMastery } from '../lib/mastery';
import { NotionMap } from '../components/NotionMap';
import { Meter, PageHead, StatusDot, StatusTag } from '../components/ui';
import { Rich, Inline } from '../components/Rich';
import { Icon } from '../components/Icon';
import { NotFound } from './NotFound';

export function CoursIndex() {
  const state = useProgress();
  const all = useMemo(() => allMastery(state), [state]);
  return (
    <>
      <PageHead title="Les cours" sub="Trois chapitres, une fiche par notion. Chaque fiche suit la même structure : définition, explication, mécanisme, exemple, à retenir, piège, question type." />
      <div className="stack">
        {chapters.map((c) => {
          const p = chapterProgress(all, c.id);
          return (
            <Link key={c.id} to={`/cours/${c.id}`} className="chapter-row">
              <span className="chapter-row-num">{c.num}</span>
              <span className="chapter-row-body">
                <span className="chapter-row-title">{c.title}</span>
                <span className="chapter-row-desc">{c.description}</span>
                <Meter value={p.score} label={c.title} />
              </span>
              <Icon name="right" size={20} className="chev" />
            </Link>
          );
        })}
      </div>
      <p className="footnote">
        <Link to="/sources" className="text-link">
          Sources utilisées et points à vérifier
        </Link>
      </p>
    </>
  );
}

function pathSteps(chapter: ChapterId, state: State) {
  const fs = fichesOf(chapter);
  const qs = qcmsOf(chapter);
  const cs = cardsOf(chapter);
  const exs = exercices.filter((e) => e.chapter === chapter);
  const eqs = examQuestions.filter((q) => q.chapter === chapter);
  const read = fs.filter((f) => state.fiches[f.id]?.read).length;
  const cardsSeen = cs.filter((c) => state.cards[c.id]).length;
  const qSeen = qs.filter((q) => state.qcm[q.id]).length;
  const exDone = exs.filter((e) => state.exercises[e.id]?.solved).length;
  const written = eqs.filter((q) => state.exams[q.id]?.submitted).length;
  const first = fs.find((f) => !state.fiches[f.id]?.read) ?? fs[0];
  const synth = synthesesOf(chapter)[0];
  return [
    { label: 'Découvrir les notions', detail: `${read} / ${fs.length} fiches lues`, to: `/cours/${chapter}/${first.id}`, done: read === fs.length },
    { label: 'Comprendre les mécanismes', detail: synth ? synth.title : 'Schémas des fiches', to: synth ? `/cours/${chapter}/synthese/${synth.id}` : `/cours/${chapter}/${fs[0].id}`, done: false },
    { label: 'Mémoriser les définitions', detail: `${cardsSeen} / ${cs.length} flashcards vues`, to: `/cartes?deck=${chapter}`, done: cardsSeen === cs.length },
    { label: 'Tester ses connaissances', detail: `${qSeen} / ${qs.length} questions faites`, to: `/entrainement/qcm?ch=${chapter}&n=10&lvl=0`, done: qSeen === qs.length },
    exs.length
      ? { label: 'Appliquer avec des exercices', detail: `${exDone} / ${exs.length} exercices réussis`, to: `/entrainement?tab=calculs`, done: exDone === exs.length }
      : { label: 'Appliquer à des situations', detail: 'QCM de niveau difficile', to: `/entrainement/qcm?ch=${chapter}&n=10&lvl=3`, done: false },
    { label: 'S’entraîner à rédiger', detail: `${written} / ${eqs.length} questions rédigées`, to: `/examen?ch=${chapter}`, done: written === eqs.length },
    { label: 'Passer un examen blanc', detail: 'Trois questions, comme le jour du devoir', to: '/examen', done: false },
  ];
}

export function ChapterPage({ id }: { id: string }) {
  const state = useProgress();
  const all = useMemo(() => allMastery(state), [state]);
  if (!isChapterId(id)) return <NotFound />;
  const c = chapterById[id];
  const fs = fichesOf(id);
  const p = chapterProgress(all, id);
  const steps = pathSteps(id, state);
  const synths = synthesesOf(id);
  return (
    <>
      <PageHead back={{ to: '/cours', label: 'Les cours' }} title={c.title} sub={c.description}>
        <p className="exam-label">{c.examLabel}</p>
      </PageHead>

      <section className="panel">
        <div className="panel-row">
          <span className="tnum">
            <b>{Math.round(p.score * 100)} %</b> de progression, {p.mastered} / {p.total} notions maîtrisées
          </span>
        </div>
        <NotionMap all={all} only={id} />
      </section>

      <section aria-labelledby="path-title">
        <h2 id="path-title" className="section-title">
          Ton parcours
        </h2>
        <ol className="path">
          {steps.map((s, i) => (
            <li key={s.label} data-done={s.done || undefined}>
              <Link to={s.to}>
                <span className="path-num" aria-hidden="true">
                  {s.done ? <Icon name="check" size={14} /> : i + 1}
                </span>
                <span className="path-body">
                  <span className="path-label">{s.label}</span>
                  <span className="path-detail">{s.detail}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="notions-title">
        <h2 id="notions-title" className="section-title">
          Les fiches
        </h2>
        <div className="list">
          {fs.map((f) => {
            const m = all[f.id];
            return (
              <Link key={f.id} to={`/cours/${id}/${f.id}`} className="row">
                <StatusDot status={m.status} />
                <span className="row-body">
                  <span className="row-title">{f.title}</span>
                  <span className="row-sub">{f.summary}</span>
                </span>
                <Icon name="right" size={18} className="chev" />
              </Link>
            );
          })}
        </div>
      </section>

      {synths.length > 0 && (
        <section aria-labelledby="synth-title">
          <h2 id="synth-title" className="section-title">
            Synthèses
          </h2>
          <div className="list">
            {synths.map((s) => (
              <Link key={s.id} to={`/cours/${id}/synthese/${s.id}`} className="row">
                <Icon name="layers" size={18} className="row-icon" />
                <span className="row-body">
                  <span className="row-title">{s.title}</span>
                  <span className="row-sub">{s.summary}</span>
                </span>
                <Icon name="right" size={18} className="chev" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

const SECTION_ORDER = [
  ['definition', 'Définition'],
  ['explication', 'Explication'],
  ['mecanisme', 'Mécanisme'],
  ['exemple', 'Exemple'],
] as const;

/** Les sept parties d’une fiche, pour le sommaire latéral (écrans larges). */
const OUTLINE = [...SECTION_ORDER, ['retenir', 'À retenir'], ['piege', 'Erreur à éviter'], ['question', 'Question type devoir']] as const;

function useCurrentSection(ids: readonly string[], key: string) {
  const [current, setCurrent] = useState<string>(ids[0]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let active = ids[0];
      for (const id of ids) {
        const el = document.getElementById(`sec-${id}`);
        if (el && el.getBoundingClientRect().top < 140) active = id;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids, key]);
  return current;
}

const OUTLINE_IDS = OUTLINE.map(([k]) => k);

export function FichePage({ chapter, id }: { chapter: string; id: string }) {
  const state = useProgress();
  const f = ficheById[id];
  useEffect(() => {
    if (f) markFicheRead(f.id);
  }, [f]);
  if (!f || f.chapter !== chapter) return <NotFound />;
  const c = chapterById[f.chapter];
  const list = fichesOf(f.chapter);
  const idx = list.findIndex((x) => x.id === f.id);
  const prev = list[idx - 1];
  const next = list[idx + 1];
  const m = notionMastery(state, f.id);
  const mastered = !!state.fiches[f.id]?.mastered;

  return (
    <div className="fiche-layout">
    <article className="fiche reading">
      <PageHead back={{ to: `/cours/${c.id}`, label: c.title }} title={f.title}>
        <div className="fiche-meta">
          <StatusTag status={m.status} />
          <span className="muted tnum">
            Fiche {idx + 1} sur {list.length}
          </span>
        </div>
        <p className="fiche-summary">{f.summary}</p>
      </PageHead>

      {f.author && (
        <dl className="author-strip">
          <div>
            <dt>Auteur ou courant</dt>
            <dd>{f.author.name}</dd>
          </div>
          <div>
            <dt>Période</dt>
            <dd>{f.author.period}</dd>
          </div>
          <div>
            <dt>Courant</dt>
            <dd>{f.author.courant}</dd>
          </div>
          <div className="author-wide">
            <dt>Idée principale</dt>
            <dd>{f.author.idee}</dd>
          </div>
          <div className="author-wide">
            <dt>Concepts clés</dt>
            <dd className="chips">
              {f.author.concepts.map((k) => (
                <span key={k} className="chip">
                  {k}
                </span>
              ))}
            </dd>
          </div>
        </dl>
      )}

      {SECTION_ORDER.map(([key, label]) => (
        <section key={key} id={`sec-${key}`} className="fiche-section">
          <h2 className="section-label">{label}</h2>
          <Rich text={f[key]} />
        </section>
      ))}

      <section id="sec-retenir" className="fiche-section">
        <h2 className="section-label">Ce qu’il faut absolument retenir</h2>
        <div className="retenir">
          <ul>
            {f.retenir.map((r) => (
              <li key={r}>
                <Inline text={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sec-piege" className="fiche-section">
        <h2 className="section-label">Erreur ou confusion à éviter</h2>
        <div className="piege">
          <Rich text={f.piege} />
        </div>
      </section>

      <section id="sec-question" className="fiche-section">
        <h2 className="section-label">Question type devoir</h2>
        <div className="qtype">
          <p className="qtype-q">{f.question.q}</p>
          <details>
            <summary>Voir les éléments de réponse attendus</summary>
            <ul>
              {f.question.elements.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <p className="sources-line">Sources : {f.sources.join(' ; ')}.</p>

      <section className="fiche-actions">
        <button type="button" className={`btn ${mastered ? 'btn-good' : 'btn-secondary'}`} aria-pressed={mastered} onClick={() => toggleFicheMastered(f.id)}>
          <Icon name="check" size={18} />
          {mastered ? 'Fiche maîtrisée' : 'Je maîtrise cette fiche'}
        </button>
        <Link to={`/entrainement/qcm?notion=${f.id}&n=${Math.min(6, m.qTotal)}&lvl=0`} className="btn btn-primary">
          M’entraîner sur cette notion
        </Link>
        <Link to={`/cartes?deck=${f.chapter}&notion=${f.id}`} className="btn btn-secondary">
          Ses flashcards
        </Link>
      </section>

      <nav className="pager" aria-label="Fiches voisines">
        {prev ? (
          <Link to={`/cours/${c.id}/${prev.id}`} className="pager-link">
            <span className="pager-dir">
              <Icon name="left" size={16} /> Précédente
            </span>
            <span className="pager-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/cours/${c.id}/${next.id}`} className="pager-link pager-next">
            <span className="pager-dir">
              Suivante <Icon name="right" size={16} />
            </span>
            <span className="pager-title">{next.title}</span>
          </Link>
        ) : (
          <Link to={`/cours/${c.id}`} className="pager-link pager-next">
            <span className="pager-dir">
              Fin du chapitre <Icon name="right" size={16} />
            </span>
            <span className="pager-title">Retour au parcours</span>
          </Link>
        )}
      </nav>
    </article>
    <FicheOutline ficheId={f.id} mastered={mastered} practice={`/entrainement/qcm?notion=${f.id}&n=${Math.min(6, m.qTotal)}&lvl=0`} />
    </div>
  );
}

function FicheOutline({ ficheId, mastered, practice }: { ficheId: string; mastered: boolean; practice: string }) {
  const current = useCurrentSection(OUTLINE_IDS, ficheId);
  return (
    <aside className="fiche-aside" aria-label="Sommaire de la fiche">
      <p className="aside-title">Sur cette fiche</p>
      <ol className="outline">
        {OUTLINE.map(([key, label]) => (
          <li key={key}>
            <button
              type="button"
              aria-current={current === key ? 'true' : undefined}
              onClick={() => document.getElementById(`sec-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>
      <div className="aside-actions">
        <button type="button" className={`btn btn-sm ${mastered ? 'btn-good' : 'btn-secondary'}`} aria-pressed={mastered} onClick={() => toggleFicheMastered(ficheId)}>
          <Icon name="check" size={16} />
          {mastered ? 'Fiche maîtrisée' : 'Je maîtrise'}
        </button>
        <Link to={practice} className="btn btn-sm btn-primary">
          M’entraîner
        </Link>
      </div>
    </aside>
  );
}

export function SynthesePage({ chapter, id }: { chapter: string; id: string }) {
  const s = syntheseById[id];
  if (!s || s.chapter !== chapter) return <NotFound />;
  const c = chapterById[s.chapter];
  const others = synthesesOf(s.chapter).filter((x) => x.id !== s.id);
  return (
    <article className="reading">
      <PageHead back={{ to: `/cours/${c.id}`, label: c.title }} title={s.title} sub={s.summary} />
      <Rich text={s.body} className="synthese" />
      {others.length > 0 && (
        <nav className="related" aria-label="Autres synthèses">
          <h2 className="section-label">Autres synthèses du chapitre</h2>
          <div className="list">
            {others.map((o) => (
              <Link key={o.id} to={`/cours/${c.id}/synthese/${o.id}`} className="row">
                <Icon name="layers" size={18} className="row-icon" />
                <span className="row-body">
                  <span className="row-title">{o.title}</span>
                </span>
                <Icon name="right" size={18} className="chev" />
              </Link>
            ))}
          </div>
        </nav>
      )}
    </article>
  );
}
