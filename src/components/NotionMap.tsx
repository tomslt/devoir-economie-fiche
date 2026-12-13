import { chapters } from '../data/chapters';
import { fichesOf } from '../data/fiches';
import type { ChapterId } from '../data/types';
import { navigate } from '../lib/router';
import type { NotionMastery } from '../lib/mastery';
import { STATUS_LABEL } from './ui';

// La carte des notions : un segment par notion, regroupé par chapitre, coloré selon l’état de maîtrise.

export function NotionMap({ all, only }: { all: Record<string, NotionMastery>; only?: ChapterId }) {
  const list = only ? chapters.filter((c) => c.id === only) : chapters;
  return (
    <div className="map-wrap">
      <div className="map">
        {list.map((c) => {
          const fs = fichesOf(c.id);
          return (
            <div key={c.id} className="map-group" style={{ flexGrow: fs.length }}>
              <div className="map-segs">
                {fs.map((f) => {
                  const m = all[f.id];
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className="map-seg"
                      data-s={m.status}
                      title={`${f.title} — ${STATUS_LABEL[m.status]}`}
                      aria-label={`${f.title} : ${STATUS_LABEL[m.status]}`}
                      onClick={() => navigate(`/cours/${c.id}/${f.id}`)}
                    />
                  );
                })}
              </div>
              {!only && <span className="map-caption">{c.num}. {c.short}</span>}
            </div>
          );
        })}
      </div>
      <div className="map-legend" aria-hidden="true">
        <span>
          <i data-s="mastered" /> Maîtrisée
        </span>
        <span>
          <i data-s="progress" /> En cours
        </span>
        <span>
          <i data-s="review" /> À revoir
        </span>
        <span>
          <i data-s="new" /> À découvrir
        </span>
      </div>
    </div>
  );
}
