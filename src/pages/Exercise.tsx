import { useMemo, useState } from 'react';
import { exerciceById } from '../data/exercices';
import { ficheById } from '../data/fiches';
import { Link } from '../lib/router';
import { addSession, recordExercise } from '../lib/store';
import { mulberry32 } from '../lib/random';
import { parseNumber, smart } from '../lib/format';
import { PageHead } from '../components/ui';
import { Inline } from '../components/Rich';
import { Icon } from '../components/Icon';
import { NotFound } from './NotFound';

export function ExercisePage({ id }: { id: string }) {
  const ex = exerciceById[id];
  const [seed, setSeed] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [stepsShown, setStepsShown] = useState(0);
  const inst = useMemo(() => (ex ? (seed === 0 ? ex.original() : ex.variant(mulberry32(seed))) : null), [ex, seed]);
  if (!ex || !inst) return <NotFound />;

  const fiche = ficheById[ex.notion];
  const verdicts = inst.fields.map((f) => {
    const v = parseNumber(values[f.key] ?? '');
    return { f, v, ok: v !== null && Math.abs(v - f.expected) <= f.tolerance + 1e-9 };
  });
  const allFilled = verdicts.every((x) => x.v !== null);
  const okCount = verdicts.filter((x) => x.ok).length;
  const allSteps = stepsShown >= inst.steps.length;

  const reset = (nextSeed: number) => {
    setSeed(nextSeed);
    setValues({});
    setChecked(false);
    setStepsShown(0);
  };

  const verify = () => {
    setChecked(true);
    const ok = verdicts.every((x) => x.ok);
    recordExercise(ex.id, ok);
    addSession({ type: 'exercice', label: `${ex.title}${seed ? ' (variante)' : ''}`, score: okCount, total: inst.fields.length });
  };

  return (
    <div className="reading exercise">
      <PageHead back={{ to: '/entrainement?tab=calculs', label: 'Exercices chiffrés' }} title={ex.title} sub={ex.summary}>
        <div className="fiche-meta">
          <span className="tag">{seed === 0 ? 'Données du dossier' : 'Variante, nouvelles données'}</span>
          <span className="muted">{ex.source}</span>
        </div>
      </PageHead>

      <details className="method">
        <summary>Méthode et formules</summary>
        <div className="formula">
          {ex.formulas.map((f) => (
            <div key={f}>{f}</div>
          ))}
        </div>
        <p>{ex.method}</p>
        {fiche && (
          <p>
            <Link to={`/cours/${fiche.chapter}/${fiche.id}`} className="text-link">
              Revoir la fiche « {fiche.title} »
            </Link>
          </p>
        )}
      </details>

      <section className="panel statement">
        <h2 className="section-label">Énoncé</h2>
        <p>
          <Inline text={inst.statement} />
        </p>
        <dl className="data-list">
          {inst.data.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd className="tnum">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="answers" aria-labelledby="answers-title">
        <h2 id="answers-title" className="section-label">
          Tes réponses
        </h2>
        <p className="muted small">Écris les nombres sans unité ; la virgule et le point sont acceptés. Mets un signe moins pour un besoin de financement ou une baisse.</p>
        <div className="fields">
          {verdicts.map(({ f, ok }) => (
            <div key={f.key} className="field" data-state={checked ? (ok ? 'ok' : 'ko') : undefined}>
              <label htmlFor={`f-${f.key}`}>{f.label}</label>
              <div className="input-wrap">
                <input
                  id={`f-${f.key}`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[f.key] ?? ''}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, [f.key]: e.target.value }));
                    setChecked(false);
                  }}
                />
                <span className="unit">{f.unit}</span>
              </div>
              {checked && (
                <span className={`field-msg ${ok ? 'ok' : 'ko'}`}>
                  {ok ? (
                    <>
                      <Icon name="check" size={14} /> Juste
                    </>
                  ) : allSteps ? (
                    <>
                      <Icon name="x" size={14} /> Attendu : {smart(f.expected, 2)} {f.unit}
                    </>
                  ) : (
                    <>
                      <Icon name="x" size={14} /> Pas encore : regarde l’étape correspondante
                    </>
                  )}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={verify} disabled={!allFilled}>
            Vérifier mes réponses
          </button>
          {checked && (
            <span className={`score-pill ${okCount === inst.fields.length ? 'ok' : ''}`} role="status">
              {okCount} / {inst.fields.length} juste{okCount > 1 ? 's' : ''}
            </span>
          )}
        </div>
      </section>

      <section className="correction" aria-labelledby="corr-title">
        <h2 id="corr-title" className="section-label">
          Correction pas à pas
        </h2>
        {stepsShown === 0 && <p className="muted">Essaie d’abord seul, puis dévoile les étapes une à une si tu bloques.</p>}
        <ol className="steps">
          {inst.steps.slice(0, stepsShown).map((s, i) => (
            <li key={i}>
              <span className="step-label">{s.label}</span>
              {s.formula && <span className="step-formula">{s.formula}</span>}
              <span className="step-calc tnum">
                {s.calc} = <b>{s.result}</b>
              </span>
            </li>
          ))}
        </ol>
        {allSteps && (
          <div className="conclusion">
            <Inline text={inst.conclusion} />
          </div>
        )}
        <div className="actions">
          {!allSteps && (
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setStepsShown((n) => n + 1)}>
                Afficher l’étape suivante
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setStepsShown(inst.steps.length)}>
                Toute la correction
              </button>
            </>
          )}
        </div>
      </section>

      <section className="panel inline-cta">
        <div>
          <h2 className="panel-title">Refaire avec d’autres chiffres</h2>
          <p className="muted">Même méthode, nouvelles données : recommence jusqu’à réussir sans regarder la correction.</p>
        </div>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => reset(Math.floor(Math.random() * 1e9) + 1)}>
            <Icon name="refresh" size={18} /> Nouvelle variante
          </button>
          {seed !== 0 && (
            <button type="button" className="btn btn-secondary" onClick={() => reset(0)}>
              Données du dossier
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
