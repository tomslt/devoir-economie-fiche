import { useCallback, useEffect, useMemo, useState } from 'react';
import { chapters, isChapterId } from '../data/chapters';
import { cards, cardsOf } from '../data/flashcards';
import { ficheById } from '../data/fiches';
import type { Flashcard } from '../data/types';
import { Link, navigate, useRoute } from '../lib/router';
import { addSession, recordCard, useProgress, type State } from '../lib/store';
import { orderCards } from '../lib/select';
import { MASTERED_BOX } from '../lib/mastery';
import { Meter, PageHead, Segmented } from '../components/ui';
import { Icon } from '../components/Icon';

type Deck = 'all' | 'histoire' | 'financement' | 'crises' | 'revoir';

function deckCards(deck: Deck, state: State, notion?: string | null): Flashcard[] {
  let pool: Flashcard[];
  if (deck === 'revoir') pool = cards.filter((c) => state.cards[c.id]?.last === 0 || (state.cards[c.id] && state.cards[c.id].box < MASTERED_BOX));
  else if (deck === 'all') pool = cards;
  else pool = cardsOf(deck);
  if (notion) pool = pool.filter((c) => c.notion === notion);
  return pool;
}

export function FlashcardsPage() {
  const { query } = useRoute();
  const state = useProgress();
  const qDeck = query.get('deck');
  const notion = query.get('notion');
  const initialDeck: Deck = qDeck === 'all' || qDeck === 'revoir' || isChapterId(qDeck ?? undefined) ? (qDeck as Deck) : 'all';
  const [deck, setDeck] = useState<Deck>(initialDeck);
  const [size, setSize] = useState<number>(notion ? 0 : 20);
  const [session, setSession] = useState<Flashcard[] | null>(null);

  useEffect(() => {
    setDeck(initialDeck);
    setSession(null);
  }, [initialDeck, notion]);

  const pool = useMemo(() => deckCards(deck, state, notion), [deck, state, notion]);
  const known = pool.filter((c) => (state.cards[c.id]?.box ?? 0) >= MASTERED_BOX).length;

  const start = () => {
    const ordered = orderCards(pool, state);
    setSession(size > 0 ? ordered.slice(0, size) : ordered);
  };

  if (session) {
    return (
      <CardSession
        cards={session}
        label={notion ? ficheById[notion]?.title ?? 'Flashcards' : deckLabel(deck)}
        onExit={() => setSession(null)}
      />
    );
  }

  return (
    <>
      <PageHead title="Flashcards" sub="Lis la question, réponds dans ta tête, retourne la carte, puis dis honnêtement si tu savais. Les cartes ratées reviennent plus vite." />
      <section className="panel setup">
        {notion && ficheById[notion] ? (
          <p className="setup-note">
            Notion sélectionnée : <b>{ficheById[notion].title}</b>.{' '}
            <button type="button" className="link-button" onClick={() => navigate(`/cartes?deck=${deck}`)}>
              Voir tout le paquet
            </button>
          </p>
        ) : (
          <Segmented<Deck>
            label="Paquet"
            value={deck}
            onChange={setDeck}
            options={[
              { value: 'all', label: 'Tout le programme' },
              ...chapters.map((c) => ({ value: c.id as Deck, label: c.short })),
              { value: 'revoir', label: 'Cartes difficiles' },
            ]}
          />
        )}
        <Segmented<number>
          label="Nombre de cartes"
          value={size}
          onChange={setSize}
          options={[
            { value: 10, label: '10' },
            { value: 20, label: '20' },
            { value: 0, label: `Toutes (${pool.length})` },
          ]}
        />
        <div className="setup-foot">
          <div className="setup-stat">
            <span className="tnum">
              <b>{known}</b> / {pool.length} cartes maîtrisées
            </span>
            <Meter value={pool.length ? known / pool.length : 0} label="Cartes maîtrisées" />
          </div>
          <button type="button" className="btn btn-primary" onClick={start} disabled={pool.length === 0}>
            Commencer
          </button>
        </div>
        {pool.length === 0 && <p className="muted">Aucune carte difficile pour l’instant : les cartes que tu rates apparaîtront ici.</p>}
      </section>
      <p className="footnote">Une carte est considérée comme maîtrisée quand tu l’as sue au moins deux fois de suite.</p>
    </>
  );
}

function deckLabel(deck: Deck): string {
  if (deck === 'all') return 'Tout le programme';
  if (deck === 'revoir') return 'Cartes difficiles';
  return chapters.find((c) => c.id === deck)?.title ?? 'Flashcards';
}

export function CardSession({ cards: initial, label, onExit, onDone, embedded }: { cards: Flashcard[]; label: string; onExit?: () => void; onDone?: (known: number, total: number) => void; embedded?: boolean }) {
  const [queue, setQueue] = useState<Flashcard[]>(initial);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [requeued, setRequeued] = useState<Set<string>>(new Set());
  const done = pos >= queue.length;
  const card = queue[pos];

  const answer = useCallback(
    (knew: boolean) => {
      if (!card) return;
      recordCard(card.id, knew);
      setResults((r) => ({ ...r, [card.id]: r[card.id] === false ? false : knew }));
      if (!knew && !requeued.has(card.id)) {
        // La carte ratée revient quelques cartes plus loin.
        setQueue((q) => {
          const copy = q.slice();
          copy.splice(Math.min(pos + 4, copy.length), 0, card);
          return copy;
        });
        setRequeued((s) => new Set(s).add(card.id));
      }
      setFlipped(false);
      setPos((p) => p + 1);
    },
    [card, pos, requeued],
  );

  useEffect(() => {
    if (done) {
      const total = initial.length;
      const knownCount = initial.filter((c) => results[c.id]).length;
      if (!embedded) addSession({ type: 'cartes', label: `Flashcards : ${label}`, score: knownCount, total });
      onDone?.(knownCount, total);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && (e.key === 'ArrowRight' || e.key === '2')) answer(true);
      else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) answer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answer, done, flipped]);

  if (done) {
    if (embedded) return null;
    const total = initial.length;
    const knownCount = initial.filter((c) => results[c.id]).length;
    const missed = initial.filter((c) => !results[c.id]);
    return (
      <div className="reading">
        <PageHead title="Session terminée" sub={label} />
        <section className="panel result">
          <span className="stat-big tnum">
            {knownCount}
            <small> / {total}</small>
          </span>
          <span className="stat-caption">cartes sues du premier coup</span>
        </section>
        {missed.length > 0 && (
          <section>
            <h2 className="section-title">À retravailler</h2>
            <div className="list">
              {missed.map((c) => (
                <Link key={c.id} to={`/cours/${c.chapter}/${c.notion}`} className="row">
                  <span className="row-body">
                    <span className="row-title">{c.front}</span>
                    <span className="row-sub">{ficheById[c.notion]?.title}</span>
                  </span>
                  <Icon name="right" size={18} className="chev" />
                </Link>
              ))}
            </div>
          </section>
        )}
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={onExit}>
            Nouvelle session
          </button>
          <Link to="/" className="btn btn-secondary">
            Accueil
          </Link>
        </div>
      </div>
    );
  }

  const fiche = ficheById[card.notion];
  return (
    <div className="card-session">
      {!embedded && (
        <div className="session-top">
          <button type="button" className="link-button" onClick={onExit}>
            <Icon name="left" size={16} /> Quitter
          </button>
          <span className="muted tnum">
            {Math.min(pos + 1, queue.length)} / {queue.length}
          </span>
        </div>
      )}
      <Meter value={pos / queue.length} label="Avancement de la session" />
      <div className="flash-stage">
        <button
          type="button"
          className={`flash ${flipped ? 'is-flipped' : ''}`}
          onClick={() => setFlipped((f) => !f)}
          aria-label={flipped ? 'Retourner la carte vers la question' : 'Retourner la carte pour voir la réponse'}
        >
          <span className="flash-face flash-front" aria-hidden={flipped}>
            <span className="flash-kicker">{fiche?.title}</span>
            <span className="flash-text">{card.front}</span>
            <span className="flash-hint">
              <Icon name="flip" size={16} /> Toucher pour retourner
            </span>
          </span>
          <span className="flash-face flash-back" aria-hidden={!flipped}>
            <span className="flash-kicker">Réponse</span>
            <span className="flash-text">{card.back}</span>
          </span>
        </button>
      </div>
      {flipped ? (
        <div className="flash-actions">
          <button type="button" className="btn btn-bad-soft" onClick={() => answer(false)}>
            <Icon name="x" size={18} /> Je ne savais pas
          </button>
          <button type="button" className="btn btn-good-soft" onClick={() => answer(true)}>
            <Icon name="check" size={18} /> Je savais
          </button>
        </div>
      ) : (
        <div className="flash-actions">
          <button type="button" className="btn btn-secondary btn-block" onClick={() => setFlipped(true)}>
            Voir la réponse
          </button>
        </div>
      )}
    </div>
  );
}
