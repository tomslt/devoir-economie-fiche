import { useEffect, useState } from 'react';
import { sprint, SPRINT_MINUTES, type SprintBlock } from '../data/sprint';
import { ficheById, fichesOf } from '../data/fiches';
import { Link } from '../lib/router';
import { PageHead } from '../components/ui';
import { Icon } from '../components/Icon';
import { Inline, Rich } from '../components/Rich';

const KEY = 'devoir-economie:1h';

interface SprintState {
  start: number | null;
  done: string[];
}

function load(): SprintState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      return { start: typeof s.start === 'number' ? s.start : null, done: Array.isArray(s.done) ? s.done.filter((x: unknown) => typeof x === 'string') : [] };
    }
  } catch {
    /* stockage indisponible : la page marche quand même, sans mémoire */
  }
  return { start: null, done: [] };
}

function save(s: SprintState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignoré */
  }
}

const scrollToBlock = (id: string) => document.getElementById(`bloc-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export function SprintPage() {
  const [st, setSt] = useState<SprintState>(load);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!st.start) return;
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 10_000);
    return () => window.clearInterval(t);
  }, [st.start]);

  const update = (next: SprintState) => {
    setSt(next);
    save(next);
  };

  const elapsed = st.start ? (now - st.start) / 60_000 : 0;
  const remaining = Math.max(0, Math.ceil(SPRINT_MINUTES - elapsed));
  const current = st.start && elapsed < SPRINT_MINUTES ? (sprint.find((b) => elapsed < b.to) ?? null) : null;

  return (
    <div className="reading sprint">
      <PageHead
        back={{ to: '/', label: 'Accueil' }}
        title="Réviser en 1 heure"
        sub="Le minimum pour les trois questions du devoir, dans l’ordre. Pour chaque bloc : lis l’essentiel, puis vérifie avec 5 QCM."
      />

      <section className="panel sprint-timer" aria-live="polite">
        {!st.start ? (
          <>
            <p className="sprint-timer-text">Lance le chrono : la page t’indique à chaque moment le bloc sur lequel tu devrais être.</p>
            <button type="button" className="btn btn-primary" onClick={() => update({ start: Date.now(), done: [] })}>
              <Icon name="clock" size={18} />
              Lancer le chrono
            </button>
          </>
        ) : current ? (
          <>
            <div className="sprint-clock-wrap">
              <span className="sprint-clock tnum">{remaining} min</span>
              <span className="muted">restantes</span>
            </div>
            <div className="sprint-now">
              <span className="muted small">Maintenant</span>
              <button type="button" className="text-link link-plain" onClick={() => scrollToBlock(current.id)}>
                {current.title}
              </button>
            </div>
            <button type="button" className="link-button" onClick={() => update({ start: null, done: [] })}>
              <Icon name="refresh" size={16} />
              Recommencer
            </button>
          </>
        ) : (
          <>
            <p className="sprint-timer-text">L’heure est écoulée. S’il te reste un moment, refais tes erreurs.</p>
            <button type="button" className="link-button" onClick={() => update({ start: null, done: [] })}>
              <Icon name="refresh" size={16} />
              Recommencer
            </button>
          </>
        )}
      </section>

      {sprint.map((b) => (
        <Block
          key={b.id}
          block={b}
          current={current?.id === b.id}
          done={st.done.includes(b.id)}
          onToggle={() => update({ ...st, done: st.done.includes(b.id) ? st.done.filter((x) => x !== b.id) : [...st.done, b.id] })}
        />
      ))}
    </div>
  );
}

function Block({ block: b, current, done, onToggle }: { block: SprintBlock; current: boolean; done: boolean; onToggle: () => void }) {
  return (
    <section id={`bloc-${b.id}`} className={`sprint-block${current ? ' is-current' : ''}${done ? ' is-done' : ''}`} aria-labelledby={`titre-${b.id}`}>
      <span className="sprint-time tnum">
        {b.from} à {b.to} min
      </span>
      <h2 id={`titre-${b.id}`} className="sprint-title">
        {b.title}
      </h2>
      <p className="sprint-goal">{b.goal}</p>

      {b.links.length > 0 && (
        <div className="sprint-links">
          {b.links.map((l) => (
            <Link key={l.to} to={l.to} className="btn btn-sm btn-secondary">
              {l.label}
            </Link>
          ))}
        </div>
      )}

      {b.authors && <Authors />}

      {b.fiches.length > 0 && (
        <div className="sprint-fiches">
          {b.fiches.map((id) => (
            <Essentiel key={id} id={id} />
          ))}
        </div>
      )}

      <div className="sprint-foot">
        <Link to={b.quiz.to} className="btn btn-primary">
          {b.quiz.label}
        </Link>
        <label className="sprint-done">
          <input type="checkbox" checked={done} onChange={onToggle} />
          Bloc terminé
        </label>
      </div>
    </section>
  );
}

function Authors() {
  return (
    <ol className="sprint-authors">
      {fichesOf('histoire').map((f) =>
        f.author ? (
          <li key={f.id}>
            <div className="sprint-author-top">
              <Link to={`/cours/histoire/${f.id}`} className="sprint-author-name">
                {f.author.name}
              </Link>
              <span className="sprint-author-meta">
                {f.author.period}, {f.author.courant}
              </span>
            </div>
            <p className="sprint-author-idea">{f.author.idee}</p>
            {f.author.concepts.length > 0 && <p className="sprint-concepts">À citer : {f.author.concepts.join(', ')}</p>}
          </li>
        ) : null,
      )}
    </ol>
  );
}

function Essentiel({ id }: { id: string }) {
  const f = ficheById[id];
  if (!f) return null;
  return (
    <article className="sprint-fiche">
      <h3 className="sprint-fiche-title">
        <Link to={`/cours/${f.chapter}/${f.id}`}>{f.title}</Link>
      </h3>
      <Rich text={f.definition} className="sprint-def" />
      <ul className="sprint-retenir">
        {f.retenir.map((r) => (
          <li key={r}>
            <Inline text={r} />
          </li>
        ))}
      </ul>
    </article>
  );
}
