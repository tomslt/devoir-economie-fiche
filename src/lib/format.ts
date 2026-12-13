// Mise en forme des nombres à la française.

const nf = (digits: number) =>
  new Intl.NumberFormat('fr-FR', { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** 12 345,68 — avec espace insécable fine pour les milliers. */
export function num(n: number, digits = 0): string {
  return nf(digits).format(n).replace(/ /g, ' ');
}

/** Nombre avec 0 à 2 décimales selon le besoin (pas de « ,00 » inutile). */
export function smart(n: number, maxDigits = 2): string {
  const rounded = Math.round(n * 10 ** maxDigits) / 10 ** maxDigits;
  for (let d = 0; d <= maxDigits; d++) {
    if (Math.abs(rounded - Math.round(rounded * 10 ** d) / 10 ** d) < 1e-9) return num(rounded, d);
  }
  return num(rounded, maxDigits);
}

export function eur(n: number, digits = 0): string {
  return `${num(n, digits)} €`;
}

export function pct(n: number, digits = 1): string {
  return `${smart(n, digits)} %`;
}

export function signed(n: number, digits = 1): string {
  const s = smart(Math.abs(n), digits);
  return n < 0 ? `−${s}` : `+${s}`;
}

/** Interprète une saisie utilisateur : « 27 000 », « 27000 € », « 4,85 % », « -12,5 ». */
export function parseNumber(input: string): number | null {
  const cleaned = input
    .replace(/[\s  €%]/g, '')
    .replace(/−/g, '-')
    .replace(',', '.');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function dateTime(ts: number): string {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ts);
}

export function plural(n: number, one: string, many: string): string {
  return `${num(n)} ${n > 1 ? many : one}`;
}
