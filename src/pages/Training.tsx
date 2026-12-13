import { useMemo, useState } from 'react';
import { chapters } from '../data/chapters';
import { qcms } from '../data/qcm';
import { exercices } from '../data/exercices';
import { Link, navigate, useRoute } from '../lib/router';
import { useProgress } from '../lib/store';
import { PageHead, Segmented } from '../components/ui';
import { Icon } from '../components/Icon';

type Ch = 'all' | 'histoire' | 'financement' | 'crises';

export function TrainingPage() {
  const { query } = useRoute();
  const tab = query.get('tab') === 'calculs' ? 'calculs' : 'qcm';
  return (
    <>
      <PageHead title="Entraînement" sub="Des QCM corrigés pour tester tes connaissances, et des exercices chiffrés pour maîtriser les méthodes de calcul." />
      <div className="tabs" role="tablist" aria-label="Type d’entraînement">
        <Link to="/entrainement" role="tab" aria-selected={tab === 'qcm'} className="tab">
          QCM
        </Link>
        <Link to="/entrainement?tab=calculs" role="tab" aria-selected={tab === 'calculs'} className="tab">
          Exercices chiffrés
        </Link>
      </div>
      {tab === 'qcm' ? <QcmSetup /> : <ExerciseList />}
    </>
  );
}

function QcmSetup() {
  const state = useProgress();
  const [ch, setCh] = useState<Ch>('all');
  const [n, setN] = useState(10);
  const [lvl, setLvl] = useState(0);
  const pool = useMemo(() => qcms.filter((q) => (ch === 'all' || q.chapter === ch) && (lvl === 0 || q.level === lvl)), [ch, lvl]);
  const unseen = pool.filter((q) => !state.qcm[q.id]).length;
  const errors = qcms.filter((q) => state.qcm[q.id]?.last === 0).length;
  const start = () => navigate(`/entrainement/qcm?ch=${ch}&n=${n}&lvl=${lvl}`);

  return (
    <>
      <section className="panel setup">
        <Segmented<Ch>
          label="Chapitre"
          value={ch}
          onChange={setCh}
          options={[{ value: 'all', label: 'Tout' }, ...chapters.map((c) => ({ value: c.id as Ch, label: c.short }))]}
        />
        <Segmented<number>
          label="Niveau"
          value={lvl}
          onChange={setLvl}
          options={[
            { value: 0, label: 'Mélangé' },
            { value: 1, label: 'Facile' },
            { value: 2, label: 'Intermédiaire' },
            { value: 3, label: 'Difficile' },
          ]}
        />
        <Segmented<number>
          label="Nombre de questions"
          value={n}
          onChange={setN}
          options={[
            { value: 10, label: '10' },
            { value: 20, label: '20' },
            { value: 30, label: '30' },
          ]}
        />
        <p className="level-help muted">
          {lvl === 1 && 'Facile : définitions et connaissances fondamentales.'}
          {lvl === 2 && 'Intermédiaire : comprendre et appliquer les notions.'}
          {lvl === 3 && 'Difficile : raisonnement, calculs, liens entre plusieurs notions.'}
          {lvl === 0 && 'Mélangé : les trois niveaux, en commençant par tes erreurs et les questions jamais vues.'}
        </p>
        <div className="setup-foot">
          <span className="tnum muted">
            {pool.length} questions disponibles, dont {unseen} jamais vues
          </span>
          <button type="button" className="btn btn-primary" onClick={start} disabled={pool.length === 0}>
            Lancer le QCM
          </button>
        </div>
      </section>

      <section className="panel inline-cta">
        <div>
          <h2 className="panel-title">Refaire mes erreurs</h2>
          <p className="muted">
            {errors > 0 ? `${errors} question${errors > 1 ? 's' : ''} dont ta dernière réponse était fausse.` : 'Aucune erreur en attente pour l’instant.'}
          </p>
        </div>
        <Link to="/entrainement/qcm?mode=erreurs&n=30" className={`btn btn-secondary ${errors === 0 ? 'is-disabled' : ''}`} aria-disabled={errors === 0}>
          Corriger mes erreurs
        </Link>
      </section>

      <p className="footnote">
        Après une mauvaise réponse, une autre question sur la même notion revient un peu plus loin dans la session. Raccourcis clavier : A à D pour répondre, Entrée pour continuer.
      </p>
    </>
  );
}

function ExerciseList() {
  const state = useProgress();
  const groups = chapters
    .map((c) => ({ c, list: exercices.filter((e) => e.chapter === c.id) }))
    .filter((g) => g.list.length > 0);
  return (
    <>
      {groups.map(({ c, list }) => (
        <section key={c.id}>
          <h2 className="section-title">{c.title}</h2>
          <div className="list">
            {list.map((e) => {
              const r = state.exercises[e.id];
              return (
                <Link key={e.id} to={`/entrainement/exercices/${e.id}`} className="row">
                  <span className={`row-icon ${r?.solved ? 'is-done' : ''}`}>
                    <Icon name={r?.solved ? 'check' : 'calc'} size={18} />
                  </span>
                  <span className="row-body">
                    <span className="row-title">{e.title}</span>
                    <span className="row-sub">{e.summary}</span>
                  </span>
                  {r && <span className="tag" data-s={r.solved ? 'mastered' : 'review'}>{r.solved ? 'Réussi' : 'À reprendre'}</span>}
                  <Icon name="right" size={18} className="chev" />
                </Link>
              );
            })}
          </div>
        </section>
      ))}
      <p className="footnote">Chaque exercice reprend d’abord les données du dossier, puis propose des variantes avec de nouveaux chiffres et la même méthode.</p>
    </>
  );
}
