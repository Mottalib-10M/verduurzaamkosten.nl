/** Netto prijs, besparing en terugverdientijd. Prijzen komen van de lezer (offerte) of als voorbeeld van Milieu Centraal. */
import { P, type Woningtype } from './params';

export const netto = (prijs: number, subsidie: number) => Math.max(0, prijs - subsidie);
/** Jaren tot de besparing de netto prijs terugbetaalt ; Infinity zonder besparing. */
export const terugverdientijd = (nettoPrijs: number, perJaar: number) => (perJaar > 0 ? nettoPrijs / perJaar : Infinity);

export type MCMaatregel = 'spouw' | 'dak' | 'vloer' | 'glas' | 'triple' | 'gevel';
export const MC_MAATREGELEN: MCMaatregel[] = ['spouw', 'dak', 'vloer', 'glas', 'gevel', 'triple'];
/** Tabelwaarden van Milieu Centraal : [kosten, subsidie, m³ gas per jaar, € per jaar bij 1,37 €/m³]. */
export function mc(m: MCMaatregel, t: Woningtype) {
  const [kosten, subsidie, m3, eur] = P.mc[m][t] as number[];
  return { kosten, subsidie, m3, eur, netto: kosten - subsidie };
}
/** Rangschikking van Milieu Centraal-maatregelen op terugverdientijd, bij de gasprijs van de lezer. */
export function rangschik(t: Woningtype, gasprijs: number, gedaan: Partial<Record<MCMaatregel, boolean>> = {}) {
  return MC_MAATREGELEN.filter((m) => !gedaan[m] && !(m === 'triple' && gedaan.glas))
    .map((m) => { const x = mc(m, t); const perJaar = x.m3 * gasprijs; return { m, ...x, perJaar, jaren: terugverdientijd(x.netto, perJaar) }; })
    .sort((a, b) => a.jaren - b.jaren);
}

export type Isolatieniveau = 'matig' | 'redelijk' | 'goed';
export const NIVEAUS: Isolatieniveau[] = ['matig', 'redelijk', 'goed'];
/** Hybride warmtepomp : de verhouding uit de tabel van Milieu Centraal (gas eruit, stroom erbij) toegepast op het gasverbruik van de lezer. */
export function hybride(t: Woningtype, niveau: Isolatieniveau, gasM3: number, gasprijs: number, stroomprijs: number) {
  const [gVoor, , gNa, kNa, ] = P.mc.hybride.tabel[t][niveau] as number[];
  const kVoor = (P.mc.hybride.tabel[t][niveau] as number[])[1];
  const aandeel = (gVoor - gNa) / gVoor;
  const kwhPerM3 = (kNa - kVoor) / (gVoor - gNa);
  const gasMinder = gasM3 * aandeel;
  const stroomMeer = gasMinder * kwhPerM3;
  const perJaar = gasMinder * gasprijs - stroomMeer * stroomprijs;
  return { aandeel, kwhPerM3, gasMinder, stroomMeer, perJaar };
}

/** Warm water : gas van de cv-ketel tegenover de stroom van een warmtepompboiler (kWh uit de productkaart). */
export function warmwater(gasM3: number, gasprijs: number, boilerKwh: number, stroomprijs: number) {
  const ketel = gasM3 * gasprijs;
  const boiler = boilerKwh * stroomprijs;
  return { ketel, boiler, verschil: ketel - boiler };
}

/** Btw in een prijs inclusief btw. */
export const btwIn = (inclusief: number, tarief: number) => inclusief - inclusief / (1 + tarief);

/** Laadpaal : vermogen begrensd door aansluiting en boordlader ; laadtijd voor de kilometers van een dag. */
export function laden(aansluiting: '1x25' | '3x25', boordladerKw: number, kmPerDag: number, kwhPer100: number) {
  const max = aansluiting === '1x25' ? P.mc.laadpaal.kw_1x25 : P.mc.laadpaal.kw_3x25;
  const kw = Math.max(0, Math.min(max, boordladerKw));
  const kwh = (kmPerDag * kwhPer100) / 100;
  return { max, kw, kwh, uren: kw > 0 ? kwh / kw : Infinity, kmPerUur: kwhPer100 > 0 ? (kw * 100) / kwhPer100 : 0 };
}
/** Verbruik afgeleid uit Milieu Centraal : 3,7 kW geeft 20 km per uur laden, 11 kW geeft 60 km. */
export const kwhPer100MC = () => (P.mc.laadpaal.kw_1x25 * 100) / P.mc.laadpaal.km_per_uur_laag;
