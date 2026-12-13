// Normalisation du texte et repérage de mots-clés dans une copie rédigée.

export function normalize(s: string): string {
  return ` ${s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9%]+/g, ' ')
    .trim()} `;
}

/** Vrai si l'une des variantes apparaît dans le texte (comparaison sans accents ni majuscules). */
export function containsAny(text: string, variants: string[]): boolean {
  const t = normalize(text);
  return variants.some((v) => {
    const n = normalize(v).trim();
    return n.length > 0 && t.includes(` ${n}`);
  });
}

export function wordCount(s: string): number {
  const m = s.trim().match(/\S+/g);
  return m ? m.length : 0;
}
