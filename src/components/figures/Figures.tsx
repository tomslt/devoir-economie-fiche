import { useId } from 'react';
import { Link } from '../../lib/router';
import { fichesOf } from '../../data/fiches';
import { FondsPretables } from './FondsPretables';

// Schémas du cours. Les schémas « en boîtes » sont en HTML pour rester lisibles sur téléphone ;
// les courbes sont en SVG.

function Marker({ id, color = 'var(--ink-2)' }: { id: string; color?: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 0 10 5 0 10z" fill={color} />
    </marker>
  );
}

// ——— Circuit économique ———
export function Circuit() {
  const uid = useId();
  const money = `${uid}-m`;
  const real = `${uid}-r`;
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string[]) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className="node" />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className="node-title">
        {title}
      </text>
      {sub.map((line, i) => (
        <text key={line} x={x + w / 2} y={y + 38 + i * 13} textAnchor="middle" className="node-sub">
          {line}
        </text>
      ))}
    </g>
  );
  const arrow = (x1: number, y1: number, x2: number, y2: number, kind: 'm' | 'r' = 'm') => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} className={kind === 'm' ? 'flow-money' : 'flow-real'} markerEnd={`url(#${kind === 'm' ? money : real})`} />
  );
  // Étiquettes détourées : elles restent lisibles même posées sur une flèche.
  const label = (x: number, y: number, lines: string[], anchor: 'start' | 'middle' | 'end' = 'middle') => (
    <text x={x} y={y} textAnchor={anchor} className="flow-label">
      {lines.map((l, i) => (
        <tspan key={l} x={x} dy={i === 0 ? 0 : 14}>
          {l}
        </tspan>
      ))}
    </text>
  );
  return (
    <figure className="figure">
      <svg viewBox="0 0 360 566" role="img" aria-labelledby={`${uid}-t`} className="diagram-svg diagram-tall">
        <title id={`${uid}-t`}>
          Circuit économique : les ménages fournissent leur force de travail aux entreprises et reçoivent des revenus ; ménages et entreprises paient des prélèvements aux
          administrations publiques, qui versent des aides ; les entreprises placent leur épargne auprès des sociétés financières, qui leur accordent des financements.
        </title>
        <defs>
          <Marker id={money} color="var(--accent)" />
          <Marker id={real} />
        </defs>
        {box(100, 6, 160, 62, 'Ménages', ['consommateurs et', 'offreurs de travail'])}
        {box(4, 232, 136, 70, 'Sociétés non', ['financières', '(entreprises)'])}
        {box(220, 232, 136, 70, 'Administrations', ['publiques : État,', 'collectivités, Sécu'])}
        {box(100, 498, 160, 62, 'Sociétés financières', ['banques, assurances,', 'fonds d’investissement'])}

        {arrow(146, 70, 96, 228, 'r')}
        {label(122, 152, ['Force de travail'])}
        {arrow(34, 228, 100, 46)}
        {label(14, 118, ['Revenus'], 'start')}

        {arrow(214, 70, 262, 228)}
        {label(236, 146, ['Prélèvements', 'obligatoires'])}
        {arrow(338, 228, 260, 48)}
        {label(305, 112, ['Aides sociales,', 'infrastructures'])}

        {arrow(142, 254, 218, 254)}
        {label(180, 246, ['Impôts'])}
        {arrow(218, 282, 142, 282)}
        {label(180, 298, ['Aides'])}

        {arrow(100, 304, 148, 496)}
        {label(134, 404, ['Épargne'], 'start')}
        {arrow(104, 526, 44, 306)}
        {label(74, 424, ['Financements'])}
      </svg>
      <figcaption>
        Flèches bleues : flux monétaires ; flèche en pointillé : la force de travail. Schéma repris de tes notes (Histoire de la pensée économique, page 2).
      </figcaption>
    </figure>
  );
}

// ——— Modes de financement ———
export function FinancementTree() {
  return (
    <figure className="figure">
      <div className="tree" role="group" aria-label="Les modes de financement">
        <div className="tree-root">Financement</div>
        <ul>
          <li>
            <span className="tree-node">
              <b>Interne</b>
            </span>
            <ul>
              <li>
                <span className="tree-node tree-leaf">Autofinancement : amortissements + bénéfices conservés</span>
              </li>
            </ul>
          </li>
          <li>
            <span className="tree-node">
              <b>Externe</b>
            </span>
            <ul>
              <li>
                <span className="tree-node">
                  <b>Indirect</b> : un établissement de crédit sert d’intermédiaire
                </span>
                <ul>
                  <li>
                    <span className="tree-node tree-leaf">Crédit bancaire (emprunt)</span>
                  </li>
                </ul>
              </li>
              <li>
                <span className="tree-node">
                  <b>Direct</b> : les marchés financiers
                </span>
                <ul>
                  <li>
                    <span className="tree-node tree-leaf">Émission d’actions (titres de propriété)</span>
                  </li>
                  <li>
                    <span className="tree-node tree-leaf">Émission d’obligations (titres de créance)</span>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
      <figcaption>Le schéma de l’évaluation formative du dossier, complété.</figcaption>
    </figure>
  );
}

// ——— Cycle économique ———
export function Cycle() {
  return (
    <figure className="figure">
      <svg viewBox="0 0 360 190" role="img" aria-label="Phases du cycle économique : expansion, crise, récession, reprise" className="diagram-svg">
        <line x1="20" y1="150" x2="344" y2="150" className="axis-line" />
        <line x1="20" y1="14" x2="20" y2="150" className="axis-line" />
        <path d="M20 96 C 60 70, 80 62, 104 62 C 140 62, 160 128, 196 128 C 232 128, 250 82, 290 58 C 310 46, 330 40, 344 38" className="cycle-curve" />
        <line x1="104" y1="62" x2="104" y2="150" className="guide" />
        <line x1="196" y1="128" x2="196" y2="150" className="guide" />
        <circle cx="104" cy="62" r="4.5" className="eq-point" />
        <circle cx="196" cy="128" r="4.5" className="mark-demande" />
        <text x="104" y="50" textAnchor="middle" className="point-label">
          Crise
        </text>
        <text x="196" y="118" textAnchor="middle" className="point-label" dy="-4">
          Reprise
        </text>
        <text x="62" y="168" textAnchor="middle" className="axis-text">
          Expansion
        </text>
        <text x="150" y="168" textAnchor="middle" className="axis-text">
          Récession
        </text>
        <text x="270" y="168" textAnchor="middle" className="axis-text">
          Expansion
        </text>
        <text x="26" y="12" className="axis-title">
          Activité économique
        </text>
        <text x="344" y="184" textAnchor="end" className="axis-title">
          Temps
        </text>
      </svg>
      <figcaption>La crise est le point de retournement : l’expansion laisse place à la récession, jusqu’à la reprise.</figcaption>
    </figure>
  );
}

// ——— Les phases d’une bulle ———
export function Bulle() {
  const uid = useId();
  return (
    <figure className="figure">
      <svg viewBox="0 0 360 230" role="img" aria-label="Déroulement classique d’une bulle spéculative en quatre phases" className="diagram-svg">
        <defs>
          <Marker id={`${uid}-a`} />
        </defs>
        <line x1="96" y1="16" x2="96" y2="196" className="phase-sep" />
        <line x1="190" y1="16" x2="190" y2="196" className="phase-sep" />
        <line x1="262" y1="16" x2="262" y2="196" className="phase-sep" />
        <line x1="10" y1="178" x2="350" y2="150" className="fundamental" />
        <text x="350" y="142" textAnchor="end" className="axis-text">
          valeur fondamentale
        </text>
        <path
          d="M10 178 C 40 176, 70 170, 96 160 C 120 150, 140 146, 156 150 C 168 152, 178 142, 190 134 C 215 118, 235 80, 250 40 C 256 26, 262 24, 266 34 C 272 48, 276 44, 280 60 C 290 110, 300 170, 312 186 C 322 196, 336 172, 350 160"
          className="bubble-curve"
        />
        <text x="252" y="20" textAnchor="middle" className="point-label">
          Pic
        </text>
        <text x="176" y="122" textAnchor="end" className="flow-label">
          Médias, enthousiasme
        </text>
        <text x="300" y="110" className="flow-label">
          Peur
        </text>
        <text x="320" y="206" textAnchor="middle" className="flow-label">
          Capitulation
        </text>
        <text x="53" y="222" textAnchor="middle" className="axis-text">
          Phase cachée
        </text>
        <text x="143" y="222" textAnchor="middle" className="axis-text">
          Prise de conscience
        </text>
        <text x="226" y="222" textAnchor="middle" className="axis-text">
          Mania
        </text>
        <text x="306" y="222" textAnchor="middle" className="axis-text">
          Éclatement
        </text>
      </svg>
      <figcaption>
        D’après le schéma du dossier (Geneva Trade Center). Phase cachée : investisseurs avertis ; prise de conscience : investisseurs institutionnels et médias ; mania : le public, l’euphorie, l’illusion d’un « nouveau paradigme » ; éclatement : déni, peur, capitulation. L’écart entre la courbe et la valeur fondamentale, c’est la bulle.
      </figcaption>
    </figure>
  );
}

// ——— Titrisation ———
export function Titrisation() {
  const steps = [
    { t: 'Banque', d: 'Elle accorde des crédits (ici, des crédits immobiliers subprimes).' },
    { t: 'Organisme de titrisation (SPV)', d: 'Il rachète les créances, les regroupe et les émet sous forme de titres : ABS, MBS, CDO.' },
    { t: 'Investisseurs institutionnels', d: 'Fonds spéculatifs (hedge funds) et fonds de pension achètent ces titres.' },
    { t: 'Le monde entier', d: 'Des parts sont revendues à des banques, des collectivités locales, des particuliers… Le risque est partout.' },
  ];
  return (
    <figure className="figure">
      <ol className="chain" aria-label="Le mécanisme de titrisation">
        {steps.map((s) => (
          <li key={s.t}>
            <b>{s.t}</b>
            <span>{s.d}</span>
          </li>
        ))}
      </ol>
      <figcaption>D’après le rappel du schéma de titrisation du dossier (source : lafinancepourtous.com).</figcaption>
    </figure>
  );
}

// ——— Spirale déflationniste ———
export function Spirale() {
  const steps = [
    'Baisse des prix',
    'Hausse des taux d’intérêt réels',
    'Baisse de l’investissement',
    'Réduction des coûts de production',
    'Compression des salaires',
    'Chute de la consommation et de la production',
    'Anticipation de la poursuite de la baisse des prix',
    'Report des achats et de l’investissement',
  ];
  return (
    <figure className="figure">
      <ol className="loop">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="loop-back">… et les prix baissent encore : le cercle recommence.</p>
      <figcaption>Le « cercle vicieux » déflationniste du dossier (document c).</figcaption>
    </figure>
  );
}

// ——— Frise chronologique ———
export function Timeline() {
  const list = fichesOf('histoire');
  return (
    <figure className="figure">
      <ol className="timeline">
        {list.map((f) => (
          <li key={f.id}>
            <span className="timeline-period">{f.author?.period}</span>
            <Link to={`/cours/histoire/${f.id}`} className="timeline-name">
              {f.author?.name}
            </Link>
            <span className="timeline-courant">{f.author?.courant}</span>
            <span className="timeline-idea">{f.summary}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function Figure({ id }: { id: string }) {
  switch (id) {
    case 'circuit':
      return <Circuit />;
    case 'fonds-pretables':
      return <FondsPretables />;
    case 'eviction':
      return <FondsPretables mode="eviction" />;
    case 'financement':
      return <FinancementTree />;
    case 'cycle':
      return <Cycle />;
    case 'bulle':
      return <Bulle />;
    case 'titrisation':
      return <Titrisation />;
    case 'spirale':
      return <Spirale />;
    case 'timeline':
      return <Timeline />;
    default:
      return null;
  }
}
