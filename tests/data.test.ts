import { describe, expect, it } from 'vitest';
import { fiches, ficheById } from '../src/data/fiches';
import { qcms } from '../src/data/qcm';
import { cards } from '../src/data/flashcards';
import { examQuestions, examQuestionById, sujets } from '../src/data/examens';
import { exercices } from '../src/data/exercices';
import { syntheses, syntheseById } from '../src/data/syntheses';
import { sprint, SPRINT_MINUTES } from '../src/data/sprint';
import { divergences } from '../src/data/sources';
import { chapters } from '../src/data/chapters';
import { FIGURES, parseInline, parseRich } from '../src/lib/rich';
import { mulberry32 } from '../src/lib/random';

const richTexts: [string, string][] = [];
for (const f of fiches) {
  for (const k of ['definition', 'explication', 'mecanisme', 'exemple', 'piege'] as const) richTexts.push([`${f.id}.${k}`, f[k]]);
}
for (const s of syntheses) richTexts.push([`synthese.${s.id}`, s.body]);
for (const q of examQuestions) richTexts.push([`exam.${q.id}`, q.model]);

describe('fiches de cours', () => {
  it('ont des identifiants uniques et couvrent les trois chapitres', () => {
    expect(new Set(fiches.map((f) => f.id)).size).toBe(fiches.length);
    for (const c of chapters) expect(fiches.filter((f) => f.chapter === c.id).length).toBeGreaterThanOrEqual(10);
  });

  it('respectent la structure en sept parties', () => {
    for (const f of fiches) {
      for (const k of ['title', 'summary', 'definition', 'explication', 'mecanisme', 'exemple', 'piege'] as const) {
        expect(f[k].trim().length, `${f.id}.${k}`).toBeGreaterThan(10);
      }
      expect(f.retenir.length, f.id).toBeGreaterThanOrEqual(3);
      expect(f.question.elements.length, f.id).toBeGreaterThanOrEqual(4);
      expect(f.question.keywords.length, f.id).toBeGreaterThanOrEqual(5);
      expect(f.sources.length, f.id).toBeGreaterThanOrEqual(1);
    }
  });

  it('présentent chaque auteur du chapitre 1 (nom, période, courant, idée, concepts)', () => {
    for (const f of fiches.filter((x) => x.chapter === 'histoire')) {
      expect(f.author, f.id).toBeDefined();
      expect(f.author!.concepts.length, f.id).toBeGreaterThanOrEqual(3);
    }
  });
});

/** Aucune balise ne doit rester visible une fois le texte analysé. */
function checkInline(where: string, t: string) {
  for (const tok of parseInline(t)) {
    if (tok.t === 'link') expect(ficheById[tok.id], `${where} lien ${tok.id}`).toBeDefined();
    const visible = tok.t === 'link' ? tok.label : tok.v;
    for (const mark of ['**', '[[', ']]', '{{', '}}']) expect(visible.includes(mark), `${where} : balise ${mark} visible dans « ${t} »`).toBe(false);
  }
}

describe('texte riche', () => {
  it('analyse le gras même quand il contient une étoile (r*, Q*)', () => {
    expect(parseInline('taux **r*** pour **r* = 8 %** et **Q* = 300**.')).toEqual([
      { t: 'text', v: 'taux ' },
      { t: 'b', v: 'r*' },
      { t: 'text', v: ' pour ' },
      { t: 'b', v: 'r* = 8 %' },
      { t: 'text', v: ' et ' },
      { t: 'b', v: 'Q* = 300' },
      { t: 'text', v: '.' },
    ]);
    expect(parseInline('**a** et **b**').filter((x) => x.t === 'b')).toHaveLength(2);
  });

  it('ne laisse aucune balise visible dans les textes courts (retenir, QCM, cartes, exercices)', () => {
    for (const f of fiches) for (const r of f.retenir) checkInline(`${f.id}.retenir`, r);
    for (const q of qcms) {
      checkInline(`${q.id}.explain`, q.explain);
      for (const t of [q.q, ...q.options, ...(q.why ?? []).filter((w): w is string => !!w)]) expect(/\*\*|\[\[|\{\{/.test(t), `${q.id} : balise dans un texte brut`).toBe(false);
    }
    for (const c of cards) for (const t of [c.front, c.back]) expect(/\*\*|\[\[|\{\{/.test(t), `${c.id} : balise dans une carte`).toBe(false);
    for (const ex of exercices) {
      const inst = ex.original();
      checkInline(`${ex.id}.statement`, inst.statement);
      checkInline(`${ex.id}.conclusion`, inst.conclusion);
    }
  });

  it('se lit sans directive inconnue, avec des figures et des liens valides', () => {
    for (const [where, text] of richTexts) {
      const blocks = parseRich(text);
      expect(blocks.length, where).toBeGreaterThan(0);
      for (const b of blocks) {
        if (b.kind === 'figure') expect(FIGURES as readonly string[], `${where} figure ${b.id}`).toContain(b.id);
        if (b.kind === 'table') {
          expect(b.rows.length, where).toBeGreaterThan(0);
          for (const r of b.rows) expect(r.length, `${where} : ligne de tableau ${r.join(' | ')}`).toBe(b.head.length);
        }
        const texts =
          b.kind === 'p' || b.kind === 'note'
            ? [b.text]
            : b.kind === 'ul' || b.kind === 'ol'
              ? b.items
              : b.kind === 'flow'
                ? b.steps
                : b.kind === 'formula'
                  ? b.lines
                  : b.kind === 'table'
                    ? [...b.head, ...b.rows.flat()]
                    : [];
        for (const t of texts) checkInline(where, t);
      }
    }
  });
});

describe('QCM', () => {
  it('atteignent les volumes demandés (30 / 40 / 40)', () => {
    expect(qcms.filter((q) => q.chapter === 'histoire').length).toBeGreaterThanOrEqual(30);
    expect(qcms.filter((q) => q.chapter === 'financement').length).toBeGreaterThanOrEqual(40);
    expect(qcms.filter((q) => q.chapter === 'crises').length).toBeGreaterThanOrEqual(40);
  });

  it('sont bien formés', () => {
    expect(new Set(qcms.map((q) => q.id)).size).toBe(qcms.length);
    for (const q of qcms) {
      expect(ficheById[q.notion], `${q.id} notion`).toBeDefined();
      expect(ficheById[q.notion].chapter, `${q.id} chapitre`).toBe(q.chapter);
      expect(q.options.length, q.id).toBe(4);
      expect(new Set(q.options.map((o) => o.trim().toLowerCase())).size, `${q.id} options en double`).toBe(4);
      expect(q.explain.length, q.id).toBeGreaterThan(20);
      if (q.why) expect(q.why.length, q.id).toBe(3);
    }
  });

  it('couvrent les trois niveaux dans chaque chapitre', () => {
    for (const c of chapters) {
      for (const lvl of [1, 2, 3]) {
        expect(qcms.filter((q) => q.chapter === c.id && q.level === lvl).length, `${c.id} niveau ${lvl}`).toBeGreaterThanOrEqual(8);
      }
    }
  });

  it('touchent chaque notion au moins deux fois', () => {
    for (const f of fiches) expect(qcms.filter((q) => q.notion === f.id).length, f.id).toBeGreaterThanOrEqual(2);
  });
});

describe('flashcards', () => {
  it('sont bien formées et couvrent chaque notion', () => {
    expect(new Set(cards.map((c) => c.id)).size).toBe(cards.length);
    for (const c of cards) {
      expect(ficheById[c.notion], c.id).toBeDefined();
      expect(ficheById[c.notion].chapter, c.id).toBe(c.chapter);
      expect(c.front.length).toBeGreaterThan(8);
      expect(c.back.length).toBeGreaterThan(8);
    }
    for (const f of fiches) expect(cards.filter((c) => c.notion === f.id).length, f.id).toBeGreaterThanOrEqual(2);
  });
});

describe('sujets blancs', () => {
  it('suivent l’ordre du devoir : auteurs, financement, crises', () => {
    expect(sujets.length).toBeGreaterThanOrEqual(5);
    for (const s of sujets) {
      const chs = s.questions.map((id) => examQuestionById[id]?.chapter);
      expect(chs, s.id).toEqual(['histoire', 'financement', 'crises']);
    }
  });

  it('ont une correction complète et une grille notée sur 20', () => {
    for (const q of examQuestions) {
      expect(q.model.length, q.id).toBeGreaterThan(600);
      expect(q.keywords.length, q.id).toBeGreaterThanOrEqual(8);
      expect(q.mecanismes.length, q.id).toBeGreaterThanOrEqual(2);
      expect(q.exemples.length, q.id).toBeGreaterThanOrEqual(1);
      expect(q.oublis.length, q.id).toBeGreaterThanOrEqual(2);
      for (const n of q.notions) expect(ficheById[n], `${q.id} ${n}`).toBeDefined();
    }
    for (const s of sujets) {
      const total = s.questions.map((id) => examQuestionById[id].grille.reduce((a, g) => a + g.points, 0)).reduce((a, b) => a + b, 0);
      expect(total, s.id).toBeCloseTo(20, 5);
    }
  });
});

describe('exercices chiffrés', () => {
  const noBadText = (s: string) => !/NaN|undefined|Infinity|\[object/.test(s);

  it('donnent les résultats attendus pour les données du dossier', () => {
    const get = (id: string) => {
      const ex = exercices.find((e) => e.id === id)!;
      return Object.fromEntries(ex.original().fields.map((f) => [f.key, f.expected]));
    };
    expect(get('ex-interets')).toMatchObject({ i: 600, t: 10600 });
    expect(get('ex-pouvoir-achat').prix).toBe(510);
    expect(get('ex-taux-reel')).toMatchObject({ reel: 5, nominale: 10800, reelle: 10500 });
    expect(get('ex-revenu-disponible')).toMatchObject({ rdm: 2250, rda: 27000, ep: 10800, tx: 40, cap: 4800, apres: -2200 });
    expect(get('ex-autofinancement')).toMatchObject({ ca: 1000000, va: 600000, ebe: 200000, bc: 85000, af: 125000, ext: 175000 });
    expect(get('ex-solde-budgetaire')).toMatchObject({ s1: -155.1, s: -158.5 });
    expect(get('ex-indicateurs-1929')).toMatchObject({ dj1: 250, dj2: -85.71, c: 54.29, g: 45.83, u: 22 });
    expect(get('ex-indicateurs-2008')).toMatchObject({ dj: -50, pi: -13.95, co: -19.05, g: -4, u: 5 });
    expect(get('ex-solvabilite')).toMatchObject({ seuil: 9.41, ratio: 8, manque: 25 });
    expect(get('ex-fonds-pretables')).toMatchObject({ r: 8, q: 300, o: 100, d: 500, p: 400, r2: 12 });
  });

  it('génèrent des variantes cohérentes (300 tirages chacun)', () => {
    for (const ex of exercices) {
      for (let seed = 1; seed <= 300; seed++) {
        const inst = ex.variant(mulberry32(seed));
        expect(inst.fields.length, ex.id).toBeGreaterThan(0);
        for (const f of inst.fields) {
          expect(Number.isFinite(f.expected), `${ex.id} ${f.key} graine ${seed}`).toBe(true);
          expect(f.tolerance, `${ex.id} ${f.key}`).toBeGreaterThan(0);
        }
        const all = [inst.statement, inst.conclusion, ...inst.data.flat(), ...inst.steps.flatMap((s) => [s.label, s.calc, s.result, s.formula ?? ''])];
        for (const s of all) expect(noBadText(s), `${ex.id} graine ${seed} : ${s}`).toBe(true);
      }
    }
  });

  it('gardent des données réalistes dans les variantes', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const rd = exercices.find((e) => e.id === 'ex-revenu-disponible')!.variant(mulberry32(seed));
      expect(rd.fields.find((f) => f.key === 'rdm')!.expected, `graine ${seed}`).toBeGreaterThan(0);
      const af = exercices.find((e) => e.id === 'ex-autofinancement')!.variant(mulberry32(seed));
      expect(af.fields.find((f) => f.key === 'bc')!.expected, `graine ${seed}`).toBeGreaterThan(0);
      const fp = exercices.find((e) => e.id === 'ex-fonds-pretables')!.variant(mulberry32(seed));
      expect(fp.fields.find((f) => f.key === 'o')!.expected, `graine ${seed}`).toBeGreaterThanOrEqual(0);
      expect(fp.fields.find((f) => f.key === 'p')!.expected, `graine ${seed}`).toBeGreaterThan(0);
    }
  });
});

describe('sources', () => {
  it('relient chaque divergence à une fiche existante', () => {
    for (const d of divergences) if (d.fiche) expect(ficheById[d.fiche], d.id).toBeDefined();
  });
});

describe('réviser en 1 heure', () => {
  it('enchaîne des blocs sans trou sur 60 minutes et ne pointe que vers des pages qui existent', () => {
    expect(sprint[0].from).toBe(0);
    expect(sprint[sprint.length - 1].to).toBe(SPRINT_MINUTES);
    for (let i = 1; i < sprint.length; i++) expect(sprint[i].from).toBe(sprint[i - 1].to);
    for (const b of sprint) {
      for (const id of b.fiches) expect(ficheById[id], id).toBeDefined();
      for (const l of b.links) {
        const syn = l.to.match(/^\/cours\/[a-z]+\/synthese\/(.+)$/);
        const fic = l.to.match(/^\/cours\/[a-z]+\/([^/]+)$/);
        if (syn) expect(syntheseById[syn[1]], l.to).toBeDefined();
        else if (fic) expect(ficheById[fic[1]], l.to).toBeDefined();
        else throw new Error(`lien inattendu ${l.to}`);
      }
    }
  });
});
