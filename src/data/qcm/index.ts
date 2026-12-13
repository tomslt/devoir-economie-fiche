import type { ChapterId, Qcm } from '../types';
import { qcmHistoire } from './histoire';
import { qcmFinancement } from './financement';
import { qcmCrises } from './crises';

export const qcms: Qcm[] = [...qcmHistoire, ...qcmFinancement, ...qcmCrises];

export const qcmById: Record<string, Qcm> = Object.fromEntries(qcms.map((x) => [x.id, x]));

export function qcmsOf(chapter: ChapterId): Qcm[] {
  return qcms.filter((x) => x.chapter === chapter);
}
