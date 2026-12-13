// Analyse du texte « riche » des données pédagogiques (sans dépendance à React, pour pouvoir être testée).

export type NoteVariant = 'complement' | 'divergence' | 'source';

export type RichBlock =
  | { kind: 'p'; text: string }
  | { kind: 'ul'; items: string[] }
  | { kind: 'ol'; items: string[] }
  | { kind: 'formula'; lines: string[] }
  | { kind: 'flow'; steps: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'note'; variant: NoteVariant; text: string }
  | { kind: 'figure'; id: string };

export const FIGURES = ['circuit', 'fonds-pretables', 'financement', 'eviction', 'cycle', 'bulle', 'titrisation', 'spirale', 'timeline'] as const;
export type FigureId = (typeof FIGURES)[number];

const ORDERED = /^\d+\.\s+/;

function splitCells(line: string): string[] {
  return line.split('|').map((c) => c.trim());
}

function parseDirective(lines: string[]): RichBlock {
  const [head, ...rest] = lines;
  const [name, ...args] = head.slice(2).trim().split(/\s+/);
  switch (name) {
    case 'formula':
      return { kind: 'formula', lines: rest.map((l) => l.trim()).filter(Boolean) };
    case 'flow':
      return { kind: 'flow', steps: rest.map((l) => l.trim()).filter(Boolean) };
    case 'table': {
      const rows = rest.filter((l) => l.trim()).map(splitCells);
      return { kind: 'table', head: rows[0] ?? [], rows: rows.slice(1) };
    }
    case 'note': {
      const v = args[0];
      const variant: NoteVariant = v === 'divergence' || v === 'source' ? v : 'complement';
      return { kind: 'note', variant, text: rest.map((l) => l.trim()).join(' ') };
    }
    case 'figure':
      return { kind: 'figure', id: args[0] ?? '' };
    default:
      throw new Error(`Directive inconnue : ${name}`);
  }
}

export function parseRich(src: string): RichBlock[] {
  const blocks: RichBlock[] = [];
  const chunks = src
    .replace(/\r/g, '')
    .split(/\n[ \t]*\n/)
    .map((c) => c.split('\n').filter((l) => l.trim() !== ''))
    .filter((c) => c.length > 0);

  for (const lines of chunks) {
    if (lines[0].trim().startsWith('::')) {
      blocks.push(parseDirective(lines.map((l) => l.trimStart())));
      continue;
    }
    // Un bloc peut mêler une phrase d’introduction et une liste.
    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (line.startsWith('- ')) {
        const items: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith('- ')) items.push(lines[i++].trim().slice(2));
        blocks.push({ kind: 'ul', items });
      } else if (ORDERED.test(line)) {
        const items: string[] = [];
        while (i < lines.length && ORDERED.test(lines[i].trim())) items.push(lines[i++].trim().replace(ORDERED, ''));
        blocks.push({ kind: 'ol', items });
      } else {
        const parts: string[] = [];
        while (i < lines.length && !lines[i].trim().startsWith('- ') && !ORDERED.test(lines[i].trim())) parts.push(lines[i++].trim());
        blocks.push({ kind: 'p', text: parts.join(' ') });
      }
    }
  }
  return blocks;
}

export type InlineToken =
  | { t: 'text'; v: string }
  | { t: 'b'; v: string }
  | { t: 'link'; id: string; label: string }
  | { t: 'cloze'; v: string };

// Le gras peut contenir une étoile isolée (r*, Q*) : « **r* = 8 %** », « **r*** ».
const INLINE = /(\*\*(?:[^*]|\*(?!\*))+?\**\*\*(?!\*)|\[\[[^\]]+\]\]|\{\{[^}]+\}\})/g;

export function parseInline(text: string): InlineToken[] {
  const out: InlineToken[] = [];
  for (const part of text.split(INLINE)) {
    if (!part) continue;
    if (part.startsWith('**') && part.endsWith('**')) out.push({ t: 'b', v: part.slice(2, -2) });
    else if (part.startsWith('[[') && part.endsWith(']]')) {
      const [id, label] = part.slice(2, -2).split('|');
      out.push({ t: 'link', id: id.trim(), label: (label ?? '').trim() });
    } else if (part.startsWith('{{') && part.endsWith('}}')) out.push({ t: 'cloze', v: part.slice(2, -2) });
    else out.push({ t: 'text', v: part });
  }
  return out;
}

/** Texte brut (sans balises) : utile pour les tests et l’accessibilité. */
export function plain(text: string): string {
  return parseInline(text)
    .map((tok) => (tok.t === 'link' ? tok.label || tok.id : tok.v))
    .join('');
}
