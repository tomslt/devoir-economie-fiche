import { useMemo } from 'react';
import { chapters } from '../data/chapters';
import { fichesOf } from '../data/fiches';
import { Link } from '../lib/router';
import { useProgress } from '../lib/store';
import { allMastery, chapterProgress, globalProgress } from '../lib/mastery';
import { NotionMap } from '../components/NotionMap';
import { Meter } from '../components/ui';
import { Icon } from '../components/Icon';
import { num } from '../lib/format';

export function Home() {
  const state = useProgress();
  const all = useMemo(() => allMastery(state), [state]);
  const g = globalProgress(all);
  const pct = Math.round(g.score * 100);
  const fresh = g.started === 0;

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">
          <span>DEVOIR</span>
          <span>ÉCONOMIE</span>
        </h1>
        <p className="hero-sub">Financement et régulation de l’économie</p>
        <p className="hero-motto">Comprendre les mécanismes. Maîtriser les notions. Réussir le devoir.</p>
        <Link to="/1h" className="btn btn-primary hero-cta">
          <Icon name="clock" size={18} />
          Réviser en 1 heure
        </Link>
      </section>

      <section className="panel progress-panel" aria-labelledby="progress-title">
        <h2 id="progress-title" className="sr-only">
          Ta progression
        </h2>
        <div className="progress-top">
          <div className="stat-main">
            <span className="stat-big tnum">
              {pct}
              <small>%</small>
            </span>
            <span className="stat-caption">de progression globale</span>
          </div>
          <dl className="stats">
            <div>
              <dt>Notions maîtrisées</dt>
              <dd className="tnum">
                {g.mastered}
                <small> / {g.total}</small>
              </dd>
            </div>
            <div>
              <dt>À revoir</dt>
              <dd className="tnum">{g.review}</dd>
            </div>
            <div>
              <dt>Pas encore vues</dt>
              <dd className="tnum">{g.total - g.started}</dd>
            </div>
          </dl>
        </div>
        <NotionMap all={all} />
        <div className="panel-foot">
          {g.review > 0 ? (
            <Link to="/a-revoir" className="text-link">
              Revoir mes {num(g.review)} notions fragiles
            </Link>
          ) : (
            <span className="muted">{fresh ? 'Chaque segment est une notion du cours : touche-en un pour ouvrir sa fiche.' : 'Aucune notion à revoir pour l’instant.'}</span>
          )}
          <Link to="/progression" className="text-link">
            Progression et historique
          </Link>
        </div>
      </section>

      <section className="express-cta">
        <span className="express-icon" aria-hidden="true">
          <Icon name="bolt" size={22} />
        </span>
        <div className="express-text">
          <h2>Révision express</h2>
          <p>10 à 15 minutes : le rappel de tes erreurs, 5 flashcards, 5 QCM et une question de cours à rédiger.</p>
        </div>
        <Link to="/express" className="btn btn-primary">
          Lancer une session
        </Link>
      </section>

      <section aria-labelledby="parts-title">
        <h2 id="parts-title" className="section-title">
          Les trois questions du devoir
        </h2>
        <div className="chapters">
          {chapters.map((c) => {
            const p = chapterProgress(all, c.id);
            const n = fichesOf(c.id).length;
            return (
              <article key={c.id} className="chapter-card">
                <span className="chapter-num">{c.examLabel.replace(' du devoir', '')}</span>
                <h3 className="chapter-title">{c.title}</h3>
                <p className="chapter-desc">{c.description}</p>
                <div className="chapter-meta">
                  <span>{n} notions à maîtriser</span>
                  <span className="tnum">{Math.round(p.score * 100)} %</span>
                </div>
                <Meter value={p.score} label={`Progression : ${c.title}`} />
                <div className="chapter-foot">
                  <span className="muted tnum">
                    {p.mastered} maîtrisée{p.mastered > 1 ? 's' : ''}
                    {p.review > 0 ? `, ${p.review} à revoir` : ''}
                  </span>
                  <Link to={`/cours/${c.id}`} className="btn btn-secondary btn-sm">
                    {p.started > 0 ? 'Continuer' : 'Commencer'}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
