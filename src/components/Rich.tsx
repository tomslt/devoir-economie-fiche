import { useState } from 'react';
import { Link } from '../lib/router';
import { parseInline, parseRich, type RichBlock } from '../lib/rich';
import { ficheById } from '../data/fiches';
import { Figure } from './figures/Figures';

function Cloze({ answer }: { answer: string }) {
  const [shown, setShown] = useState(false);
  return shown ? (
    <mark className="cloze cloze-shown">{answer}</mark>
  ) : (
    <button type="button" className="cloze" onClick={() => setShown(true)} aria-label="Révéler le mot manquant">
      <span style={{ width: `${Math.max(3, Math.min(answer.length, 22)) * 0.55}em` }} />
    </button>
  );
}

export function Inline({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((tok, i) => {
        if (tok.t === 'b') return <strong key={i}>{tok.v}</strong>;
        if (tok.t === 'cloze') return <Cloze key={i} answer={tok.v} />;
        if (tok.t === 'link') {
          const f = ficheById[tok.id];
          if (!f) return <span key={i}>{tok.label || tok.id}</span>;
          return (
            <Link key={i} to={`/cours/${f.chapter}/${f.id}`} className="inline-link">
              {tok.label || f.title}
            </Link>
          );
        }
        return <span key={i}>{tok.v}</span>;
      })}
    </>
  );
}

const NOTE_LABEL = {
  complement: 'Complément hors supports',
  divergence: 'Point à vérifier dans tes supports',
  source: 'Source',
} as const;

function Block({ b }: { b: RichBlock }) {
  switch (b.kind) {
    case 'p':
      return (
        <p>
          <Inline text={b.text} />
        </p>
      );
    case 'ul':
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}>
              <Inline text={it} />
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol>
          {b.items.map((it, i) => (
            <li key={i}>
              <Inline text={it} />
            </li>
          ))}
        </ol>
      );
    case 'formula':
      return (
        <div className="formula" role="group" aria-label="Formule">
          {b.lines.map((l, i) => (
            <div key={i}>
              <Inline text={l} />
            </div>
          ))}
        </div>
      );
    case 'flow':
      return (
        <ol className="flow">
          {b.steps.map((s, i) => (
            <li key={i}>
              <Inline text={s} />
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                {b.head.map((h, i) => (
                  <th key={i} scope="col">
                    <Inline text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row" data-label={b.head[0] || undefined}>
                        <Inline text={c} />
                      </th>
                    ) : (
                      <td key={j} data-label={b.head[j]}>
                        <Inline text={c} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'note':
      return (
        <aside className={`note note-${b.variant}`}>
          <span className="note-label">{NOTE_LABEL[b.variant]}</span>
          <Inline text={b.text} />
        </aside>
      );
    case 'figure':
      return <Figure id={b.id} />;
  }
}

export function Rich({ text, className }: { text: string; className?: string }) {
  const blocks = parseRich(text);
  return (
    <div className={`rich ${className ?? ''}`}>
      {blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
    </div>
  );
}
