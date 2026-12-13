import { useMemo, useRef, useState } from 'react';
import { chapters } from '../data/chapters';
import { fichesOf, ficheById } from '../data/fiches';
import { qcms } from '../data/qcm';
import { cards } from '../data/flashcards';
import { exercices } from '../data/exercices';
import { examQuestions } from '../data/examens';
import { divergences, sourceDocs } from '../data/sources';
import { Link } from '../lib/router';
import { exportProgress, importProgress, resetProgress, storageAvailable, useProgress } from '../lib/store';
import { allMastery, chapterProgress, globalProgress, MASTERED_BOX } from '../lib/mastery';
import { dateTime, smart } from '../lib/format';
import { Empty, Meter, PageHead, StatusDot, StatusTag } from '../components/ui';
import { Icon } from '../components/Icon';

// ——— À revoir ———

export function ReviewPage() {
  const state = useProgress();
  const all = useMemo(() => allMastery(state), [state]);
  const wrongQ = qcms.filter((q) => state.qcm[q.id]?.last === 0);
  const hardCards = cards.filter((c) => state.cards[c.id]?.last === 0);
  const groups = chapters.map((c) => ({ c, list: fichesOf(c.id).filter((f) => all[f.id].status === 'review') }));
  const total = groups.reduce((s, g) => s + g.list.length, 0);

  return (
    <>
      <PageHead title="À revoir" sub="Les notions où tu as commis une erreur récente. Une notion sort de cette liste dès que tu réponds juste aux questions et aux cartes ratées." />
      <div className="actions actions-top">
        <Link to="/entrainement/qcm?mode=erreurs&n=30" className={`btn btn-primary ${wrongQ.length ? '' : 'is-disabled'}`} aria-disabled={!wrongQ.length}>
          Refaire mes {wrongQ.length} QCM ratés
        </Link>
        <Link to="/cartes?deck=revoir" className={`btn btn-secondary ${hardCards.length ? '' : 'is-disabled'}`} aria-disabled={!hardCards.length}>
          Revoir mes {hardCards.length} cartes ratées
        </Link>
      </div>
      {total === 0 ? (
        <Empty title="Rien à revoir pour l’instant">
          <p className="muted">Fais un QCM ou une série de flashcards : les notions sur lesquelles tu te trompes apparaîtront ici.</p>
          <Link to="/express" className="btn btn-primary">
            Lancer une révision express
          </Link>
        </Empty>
      ) : (
        groups
          .filter((g) => g.list.length > 0)
          .map(({ c, list }) => (
            <section key={c.id}>
              <h2 className="section-title">{c.title}</h2>
              <div className="list">
                {list.map((f) => {
                  const m = all[f.id];
                  return (
                    <div key={f.id} className="row row-static">
                      <StatusDot status={m.status} />
                      <span className="row-body">
                        <Link to={`/cours/${f.chapter}/${f.id}`} className="row-title row-link">
                          {f.title}
                        </Link>
                        <span className="row-sub">
                          {m.errors} erreur{m.errors > 1 ? 's' : ''} en attente
                        </span>
                      </span>
                      <Link to={`/entrainement/qcm?notion=${f.id}&n=${Math.min(6, m.qTotal)}&lvl=0`} className="btn btn-secondary btn-sm">
                        S’entraîner
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          ))
      )}
    </>
  );
}

// ——— Progression et historique ———

const TYPE_LABEL: Record<string, string> = {
  qcm: 'QCM',
  cartes: 'Flashcards',
  express: 'Express',
  examen: 'Examen',
  exercice: 'Calcul',
  redaction: 'Rédaction',
};

export function ProgressPage() {
  const state = useProgress();
  const all = useMemo(() => allMastery(state), [state]);
  const g = globalProgress(all);
  const answered = Object.keys(state.qcm).length;
  const totalAnswers = Object.values(state.qcm).reduce((s, r) => s + r.seen, 0);
  const totalRight = Object.values(state.qcm).reduce((s, r) => s + r.correct, 0);
  const cardsMastered = cards.filter((c) => (state.cards[c.id]?.box ?? 0) >= MASTERED_BOX).length;
  const exSolved = exercices.filter((e) => state.exercises[e.id]?.solved).length;
  const written = examQuestions.filter((q) => state.exams[q.id]?.submitted).length;
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const doExport = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'progression-devoir-economie.json';
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Fichier de progression téléchargé.');
  };

  const doImport = async (file: File) => {
    const ok = importProgress(await file.text());
    setMsg(ok ? 'Progression importée.' : 'Ce fichier ne contient pas une progression valide.');
  };

  return (
    <>
      <PageHead title="Progression et historique" sub="Tout est enregistré automatiquement dans ce navigateur, sans compte." />
      {!storageAvailable() && (
        <p className="note note-divergence">
          <span className="note-label">Sauvegarde impossible</span>
          Le navigateur refuse l’enregistrement (navigation privée ?). Ta progression sera perdue à la fermeture de la page.
        </p>
      )}
      <section className="panel">
        <div className="progress-top">
          <div className="stat-main">
            <span className="stat-big tnum">
              {Math.round(g.score * 100)}
              <small>%</small>
            </span>
            <span className="stat-caption">de progression globale</span>
          </div>
          <dl className="stats">
            <div>
              <dt>Questions de QCM faites</dt>
              <dd className="tnum">
                {answered}
                <small> / {qcms.length}</small>
              </dd>
            </div>
            <div>
              <dt>Réussite au QCM</dt>
              <dd className="tnum">{totalAnswers ? `${Math.round((totalRight / totalAnswers) * 100)} %` : '—'}</dd>
            </div>
            <div>
              <dt>Flashcards maîtrisées</dt>
              <dd className="tnum">
                {cardsMastered}
                <small> / {cards.length}</small>
              </dd>
            </div>
            <div>
              <dt>Exercices réussis</dt>
              <dd className="tnum">
                {exSolved}
                <small> / {exercices.length}</small>
              </dd>
            </div>
            <div>
              <dt>Questions rédigées</dt>
              <dd className="tnum">
                {written}
                <small> / {examQuestions.length}</small>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section>
        <h2 className="section-title">Par chapitre</h2>
        <div className="stack">
          {chapters.map((c) => {
            const p = chapterProgress(all, c.id);
            return (
              <div key={c.id} className="panel">
                <div className="panel-row">
                  <Link to={`/cours/${c.id}`} className="panel-title row-link">
                    {c.title}
                  </Link>
                  <span className="tnum">{Math.round(p.score * 100)} %</span>
                </div>
                <Meter value={p.score} label={c.title} />
                <ul className="notion-status">
                  {fichesOf(c.id).map((f) => (
                    <li key={f.id}>
                      <Link to={`/cours/${c.id}/${f.id}`}>{f.title}</Link>
                      <StatusTag status={all[f.id].status} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="section-title">Historique des sessions</h2>
        {state.sessions.length === 0 ? (
          <p className="muted">Aucune session pour l’instant.</p>
        ) : (
          <div className="list">
            {state.sessions.slice(0, 40).map((s) => (
              <div key={s.id} className="row row-static">
                <span className="tag">{TYPE_LABEL[s.type] ?? s.type}</span>
                <span className="row-body">
                  <span className="row-title">{s.label}</span>
                  <span className="row-sub">{dateTime(s.at)}</span>
                </span>
                {s.total ? (
                  <span className="tnum">
                    {smart(s.score ?? 0, 1)} / {s.total}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="section-title">Changer d’appareil</h2>
        <p className="muted small">La progression reste sur cet appareil. Pour la retrouver ailleurs (téléphone, ordinateur), exporte-la puis importe le fichier sur l’autre appareil.</p>
        <div className="actions">
          <button type="button" className="btn btn-secondary" onClick={doExport}>
            Exporter ma progression
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => fileRef.current?.click()}>
            Importer un fichier
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void doImport(f);
              e.target.value = '';
            }}
          />
        </div>
        {msg && (
          <p className="muted small" role="status">
            {msg}
          </p>
        )}
      </section>

      <section>
        <h2 className="section-title">Recommencer à zéro</h2>
        {!confirm ? (
          <button type="button" className="btn btn-secondary" onClick={() => setConfirm(true)}>
            Effacer toute ma progression
          </button>
        ) : (
          <div className="confirm">
            <p>Toutes tes réponses, cartes, brouillons et sessions seront supprimés de cet appareil. Cette action est définitive.</p>
            <div className="actions">
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  resetProgress();
                  setConfirm(false);
                  setMsg('Progression effacée.');
                }}
              >
                Oui, tout effacer
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setConfirm(false)}>
                Annuler
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="footnote">
        <Link to="/sources" className="text-link">
          Sources utilisées et points à vérifier
        </Link>
      </p>
    </>
  );
}

// ——— Sources ———

export function SourcesPage() {
  return (
    <div className="reading">
      <PageHead back={{ to: '/cours', label: 'Les cours' }} title="Sources et points à vérifier" sub="Le site est construit à partir de tes supports de cours. Les compléments extérieurs sont toujours signalés comme tels dans les fiches." />
      <section>
        <h2 className="section-title">Les supports utilisés</h2>
        <div className="list">
          {sourceDocs.map((d) => (
            <div key={d.id} className="row row-static row-top">
              <Icon name="book" size={18} className="row-icon" />
              <span className="row-body">
                <span className="row-title">{d.title}</span>
                <span className="row-sub">{d.kind}</span>
                <span className="row-text">{d.usage}</span>
              </span>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-title">Divergences et informations à vérifier</h2>
        <p className="muted small">Quand deux supports ne disent pas la même chose, ou qu’une information est incomplète, le site le signale ici et dans la fiche concernée.</p>
        <div className="stack">
          {divergences.map((d) => (
            <article key={d.id} className="panel">
              <h3 className="panel-title">{d.topic}</h3>
              <p className="muted small">{d.where}</p>
              <p>{d.detail}</p>
              <p className="retenir-line">
                <b>À retenir :</b> {d.retenir}
              </p>
              {d.fiche && ficheById[d.fiche] && (
                <Link to={`/cours/${ficheById[d.fiche].chapter}/${d.fiche}`} className="text-link">
                  Fiche « {ficheById[d.fiche].title} »
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
