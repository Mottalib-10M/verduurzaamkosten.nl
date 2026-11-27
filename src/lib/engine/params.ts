/** Waarden 2026 en 2027 (regeling Staatscourant 27.11.2026), één keer gelezen uit `data/params-2026.json` (RECETTE §4). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export type Jaar = 2026 | 2027;
export type Woningtype = 'tussen' | 'hoek' | 'twee' | 'vrij';
export const TYPES: Woningtype[] = raw.mc.types as Woningtype[];
export const typeVan = (i: number): Woningtype => TYPES[Math.max(0, Math.min(3, Math.round(i)))];
