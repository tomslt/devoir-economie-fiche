import { useId, useState } from 'react';
import { smart } from '../../lib/format';

// Marché des fonds prêtables, modèle illustratif calé sur le dossier : équilibre à 8 % pour 300.
// Offre : Q = 50 r − 100 (+ 200 si l’épargne augmente). Demande : Q = 700 − 50 r (+ 400 si l’État emprunte).

const W = 360;
const H = 300;
const L = 46;
const R = 344;
const T = 36;
const B = 252;
const QMAX = 800;
const RMAX = 16;
const x = (q: number) => L + (q / QMAX) * (R - L);
const y = (r: number) => B - (r / RMAX) * (B - T);

const offre = (r: number, shift: number) => 50 * r - 100 + shift;
const demande = (r: number, shift: number) => 700 - 50 * r + shift;

function equilibre(os: number, ds: number) {
  const r = (800 + ds - os) / 100;
  return { r, q: offre(r, os) };
}

/** Segment d’une droite Q = a + b r, limité au cadre du graphique. */
function segment(f: (r: number) => number) {
  const pts: [number, number][] = [];
  for (let r = 0; r <= RMAX; r += 0.25) {
    const q = f(r);
    if (q >= 0 && q <= QMAX) pts.push([q, r]);
  }
  const [q1, r1] = pts[0];
  const [q2, r2] = pts[pts.length - 1];
  return { x1: x(q1), y1: y(r1), x2: x(q2), y2: y(r2) };
}

interface Props {
  mode?: 'interactif' | 'eviction';
}

export function FondsPretables({ mode = 'interactif' }: Props) {
  const interactive = mode === 'interactif';
  const [rate, setRate] = useState(8);
  const [etat, setEtat] = useState(mode === 'eviction');
  const [epargne, setEpargne] = useState(false);
  const uid = useId();
  const ds = etat ? 400 : 0;
  const os = epargne ? 200 : 0;
  const eq0 = equilibre(0, 0);
  const eq = equilibre(os, ds);
  const qo = Math.max(0, offre(rate, os));
  const qd = Math.max(0, demande(rate, ds));
  const gap = qd - qo;
  const shifted = etat || epargne;

  const sO = segment((r) => offre(r, 0));
  const sD = segment((r) => demande(r, 0));
  const sO2 = segment((r) => offre(r, os));
  const sD2 = segment((r) => demande(r, ds));

  let message: string;
  if (Math.abs(gap) < 0.5) {
    message = `À ${smart(rate, 1)} %, la quantité offerte égale la quantité demandée (${smart(qo)}) : c’est l’équilibre du marché.`;
  } else if (gap > 0) {
    message = `À ${smart(rate, 1)} %, les épargnants offrent ${smart(qo)} et les emprunteurs demandent ${smart(qd)} : pénurie de ${smart(gap)}. Le taux tend à monter vers ${smart(eq.r, 1)} %.`;
  } else {
    message = `À ${smart(rate, 1)} %, les épargnants offrent ${smart(qo)} et les emprunteurs ne demandent que ${smart(qd)} : excédent de ${smart(-gap)}. Le taux tend à baisser vers ${smart(eq.r, 1)} %.`;
  }

  const arrow = `${uid}-arrow`;

  return (
    <figure className="figure figure-chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${uid}-title`} className="chart-svg">
        <title id={`${uid}-title`}>
          Marché des fonds prêtables : offre croissante, demande décroissante, équilibre à {smart(eq.r, 1)} % pour {smart(eq.q)}.
        </title>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="var(--ink-2)" />
          </marker>
        </defs>
        {/* Grille et axes */}
        {[4, 8, 12, 16].map((r) => (
          <g key={`r${r}`}>
            <line x1={L} x2={R} y1={y(r)} y2={y(r)} className="grid-line" />
            {Math.abs(y(r) - y(eq.r)) > 12 && (
              <text x={L - 8} y={y(r) + 4} textAnchor="end" className="axis-text">
                {r} %
              </text>
            )}
          </g>
        ))}
        {[200, 400, 600, 800].map((q) =>
          Math.abs(x(q) - x(eq.q)) > 26 ? (
            <text key={`q${q}`} x={x(q)} y={B + 18} textAnchor="middle" className="axis-text">
              {q}
            </text>
          ) : null,
        )}
        {/* Valeurs d’équilibre, lues sur les axes comme dans le graphique du dossier (r*, Q*) */}
        <text x={L - 8} y={y(eq.r) + 4} textAnchor="end" className="axis-eq">
          {smart(eq.r, 1)} %
        </text>
        <text x={x(eq.q)} y={B + 18} textAnchor="middle" className="axis-eq">
          {smart(eq.q)}
        </text>
        <line x1={L} x2={R} y1={B} y2={B} className="axis-line" />
        <line x1={L} x2={L} y1={T - 8} y2={B} className="axis-line" />
        <text x={6} y={16} className="axis-title">
          Taux d’intérêt réel
        </text>
        <text x={R} y={H - 6} textAnchor="end" className="axis-title">
          Quantité de fonds prêtables
        </text>

        {/* Courbes d’origine (en pointillé si elles se sont déplacées) */}
        <line {...sO} className={`curve curve-offre ${epargne ? 'is-ghost' : ''}`} />
        <line {...sD} className={`curve curve-demande ${etat ? 'is-ghost' : ''}`} />
        <text x={sO.x2 - 4} y={sO.y2 - 6} textAnchor="end" className="curve-label">
          O
        </text>
        <text x={sD.x1 + 5} y={sD.y1 - 7} className="curve-label">
          D
        </text>
        {epargne && (
          <>
            <line {...sO2} className="curve curve-offre" />
            <text x={sO2.x2 - 4} y={sO2.y2 - 6} textAnchor="end" className="curve-label">
              O2
            </text>
          </>
        )}
        {etat && (
          <>
            <line {...sD2} className="curve curve-demande" />
            <text x={Math.min(sD2.x1 + 6, R - 20)} y={sD2.y1 + 16} className="curve-label">
              D2
            </text>
            <line x1={x(demande(10.5, 0)) + 6} y1={y(10.5)} x2={x(demande(10.5, ds)) - 8} y2={y(10.5)} stroke="var(--ink-2)" strokeWidth="1.4" markerEnd={`url(#${arrow})`} />
          </>
        )}

        {/* Équilibres */}
        {shifted && (
          <g className="eq-ghost">
            <circle cx={x(eq0.q)} cy={y(eq0.r)} r="4" />
            <text x={x(eq0.q)} y={y(eq0.r) - 11} textAnchor="middle" className="point-label is-ghost">
              E
            </text>
          </g>
        )}
        <line x1={L} x2={x(eq.q)} y1={y(eq.r)} y2={y(eq.r)} className="guide" />
        <line x1={x(eq.q)} x2={x(eq.q)} y1={y(eq.r)} y2={B} className="guide" />
        <circle cx={x(eq.q)} cy={y(eq.r)} r="5" className="eq-point" />
        <text x={x(eq.q)} y={y(eq.r) - 12} textAnchor="middle" className="point-label">
          {shifted ? 'E2' : 'E'}
        </text>

        {/* Taux choisi : quantités offerte et demandée */}
        {interactive && Math.abs(gap) >= 0.5 && (
          <g>
            <line x1={L} x2={R} y1={y(rate)} y2={y(rate)} className="rate-line" />
            <line x1={x(Math.min(qo, qd))} x2={x(Math.max(qo, qd))} y1={y(rate)} y2={y(rate)} className={gap > 0 ? 'gap-line gap-penurie' : 'gap-line gap-excedent'} />
            <circle cx={x(qo)} cy={y(rate)} r="4" className="mark-offre" />
            <circle cx={x(qd)} cy={y(rate)} r="4" className="mark-demande" />
            <text
              x={(x(qo) + x(qd)) / 2}
              y={y(rate) + (gap > 0 ? 18 : -9)}
              textAnchor="middle"
              className={gap > 0 ? 'gap-label gap-penurie' : 'gap-label gap-excedent'}
            >
              {gap > 0 ? `Pénurie : ${smart(gap)}` : `Excédent : ${smart(-gap)}`}
            </text>
          </g>
        )}
      </svg>

      {interactive ? (
        <div className="chart-controls">
          <label className="slider">
            <span>
              Taux d’intérêt : <b className="tnum">{smart(rate, 1)} %</b>
            </span>
            <input type="range" min={2} max={14} step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} aria-label="Taux d’intérêt testé" />
          </label>
          <div className="seg" role="group" aria-label="Déplacer les courbes">
            <button type="button" aria-pressed={etat} onClick={() => setEtat((v) => !v)}>
              L’État emprunte massivement
            </button>
            <button type="button" aria-pressed={epargne} onClick={() => setEpargne((v) => !v)}>
              Les ménages épargnent plus
            </button>
            <button type="button" onClick={() => { setRate(eq.r); }}>
              Placer le taux à l’équilibre
            </button>
          </div>
          <p className="chart-message" aria-live="polite">
            {message}
            {etat && ' La demande s’est déplacée vers la droite (D → D2) : le taux d’équilibre monte, c’est l’effet d’éviction.'}
            {epargne && ' L’offre s’est déplacée vers la droite (O → O2) : plus d’épargne fait baisser le taux d’équilibre.'}
          </p>
        </div>
      ) : (
        <figcaption>
          L’emprunt de l’État déplace la demande de D à D2 : le taux d’équilibre passe de 8 % à 12 %, comme dans le graphique du dossier.
        </figcaption>
      )}
      {interactive && (
        <figcaption>Modèle illustratif construit pour retrouver l’équilibre du dossier (8 %, 300). Fais glisser le taux, puis déplace les courbes.</figcaption>
      )}
    </figure>
  );
}
