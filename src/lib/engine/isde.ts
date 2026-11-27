/** ISDE (RVO) voor woningeigenaren : warmtepomp, isolatie, glas. 2027 = regeling Staatscourant 2026, 40906 (27.11.2026). */
import { P, type Jaar } from './params';

export type Maatregel = 'spouw' | 'gevel' | 'dak' | 'zolder' | 'vloer' | 'bodem';
export const MAATREGELEN: Maatregel[] = ['spouw', 'gevel', 'dak', 'zolder', 'vloer', 'bodem'];

export interface WpInvoer {
  kw: number;
  /** A+++ energielabel. */
  aplus: boolean;
  /** Communiceert via EEBus, S2 of Matter (bonus alleen vanaf 2027). */
  slim: boolean;
  /** Eerste warmtepomp van de aanvrager (anders: alleen per kW, zonder startbedrag of bonus). */
  eerste: boolean;
  /** Jaar van installatie. */
  installatie: Jaar;
  /** Gekocht (opdracht getekend) uiterlijk 31.12.2026. */
  gekocht2026: boolean;
}
export interface WpUit { bedrag: number; regime: Jaar; start: number; perKw: number; label: number; slim: number; tweedeOnbekend: boolean }

/** Lucht-water (ook hybride). Overgang : gekocht in 2026, geplaatst in 2027 → bedragen 2026, zonder slimme bonus. */
export function isdeWarmtepomp(x: WpInvoer): WpUit {
  const regime: Jaar = x.installatie === 2027 && !x.gekocht2026 ? 2027 : 2026;
  const t = P.isde.warmtepomp[regime];
  const kw = Math.max(0, x.kw);
  if (!x.eerste) {
    // 2026 : tweede pomp 225 €/kW zonder startbedrag ; 2027 : niet gepubliceerd.
    if (regime === 2027) return { bedrag: 0, regime, start: 0, perKw: 0, label: 0, slim: 0, tweedeOnbekend: true };
    const perKw = kw * P.isde.warmtepomp['2026'].tweede_per_kw;
    return { bedrag: perKw, regime, start: 0, perKw, label: 0, slim: 0, tweedeOnbekend: false };
  }
  const perKw = kw * t.per_kw;
  const label = x.aplus ? t.label_bonus : 0;
  const slim = regime === 2027 && x.slim ? t.slim_bonus : 0;
  const som = t.start + perKw + label + slim;
  return { bedrag: Math.max(P.isde.warmtepomp.minimum, som), regime, start: t.start, perKw, label, slim, tweedeOnbekend: false };
}

export interface IsoUit { bedrag: number; basis: number; bonus: number; m2: number; teKlein: boolean; afgetopt: boolean }
/** Isolatie, uitvoering 2025 of later. Basis × 2 bij een tweede maatregel (of warmtepomp) binnen 24 maanden ; biobased bonus nooit verdubbeld.
 *  Uitvoering in 2027 : alleen spouwmuur wijzigt (€ 6 per m², art. 4.5.4 lid 1 d, Staatscourant 2026, 40906). */
export function isdeIsolatie(m: Maatregel, m2: number, opts: { dubbel?: boolean; biobased?: boolean; jaar?: Jaar } = {}): IsoUit {
  const t = P.isde.isolatie[m];
  const perM2 = opts.jaar === 2027 && 'per_m2_2027' in t ? t.per_m2_2027 : t.per_m2;
  const teKlein = m2 < t.min;
  const afgetopt = m2 > t.max;
  const opp = teKlein ? 0 : Math.min(m2, t.max);
  const basis = opp * perM2 * (opts.dubbel ? P.isde.isolatie.factor_dubbel : 1);
  const bonus = opts.biobased ? opp * t.bio : 0;
  return { bedrag: basis + bonus, basis, bonus, m2: opp, teKlein, afgetopt };
}

export type Glas = 'hrpp' | 'triple_nieuw';
/** Glas : 3 tot 45 m². Plaatsing 2027 : bedragen 2027, behalve triple in nieuwe kozijnen gekocht uiterlijk 31.12.2026 (bedrag 2026). */
export function isdeGlas(g: Glas, m2: number, plaatsing: Jaar, gekocht2026: boolean) {
  const teKlein = m2 < P.isde.glas.min;
  const opp = teKlein ? 0 : Math.min(m2, P.isde.glas.max);
  const regime: Jaar = plaatsing === 2026 || (g === 'triple_nieuw' && gekocht2026) ? 2026 : 2027;
  const perM2 = P.isde.glas[regime][g];
  return { bedrag: opp * perM2, perM2, regime, m2: opp, teKlein, afgetopt: m2 > P.isde.glas.max };
}
