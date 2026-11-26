/** HR++ of triple in nieuwe kozijnen : ISDE en netto bij plaatsing in 2026 of 2027 (voorlopig), overgang bij aankoop in 2026. */
import { isdeGlas, netto, P, type Glas } from '../engine';
import { T, eur, num, V, jaNee, voorlopig, uiterlijk, mcDatum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Nieuw glas: wat kost het netto?', 'New glazing: what does it cost net?'),
  cta: T(l, 'ISDE voor een combinatie', 'ISDE for a combination'),
  exemple: () => T(l, `${P.exemple.description.nl}; ${V.glas_m2} m² glas, gemiddelde HR++-prijs van Milieu Centraal (${mcDatum('mc_glas', l)})`, `${P.exemple.description.en}; ${V.glas_m2} m² of glass, Milieu Centraal’s average HR++ price (${mcDatum('mc_glas', l)})`),
  inputs: [
    { id: 'glas', label: T(l, 'Welk glas?', 'Which glazing?'), def: 0, choisir: T(l, 'Kies het glas', 'Choose the glazing'), options: [{ value: '1', label: T(l, 'HR++ in bestaande kozijnen', 'HR++ in existing frames') }, { value: '2', label: T(l, 'Triple in nieuwe kozijnen', 'Triple in new frames') }] },
    { id: 'm2', label: T(l, 'Glasoppervlak', 'Glass area'), def: V.glas_m2, unit: 'm²', max: 500 },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.glas.hoek[0], unit: '€', max: 200000 },
    { id: 'gekocht', label: T(l, `Gekocht (opdracht getekend) uiterlijk ${uiterlijk(l)}?`, `Bought (order signed) by ${uiterlijk(l)}?`), def: 0, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const g: Glas = v.glas === 2 ? 'triple_nieuw' : 'hrpp';
    const a = isdeGlas(g, v.m2, 2026, true), b = isdeGlas(g, v.m2, 2027, v.gekocht === 1);
    return {
      head: [T(l, 'Netto bij plaatsing in 2026', 'Net if fitted in 2026'), eur(netto(v.prijs, a.bedrag), l)],
      rows: [
        [T(l, `ISDE 2026 (${num(a.perM2, l)} €/m²)`, `ISDE 2026 (€${num(a.perM2, l)}/m²)`), eur(a.bedrag, l)],
        [T(l, `ISDE bij plaatsing in 2027 (${num(b.perM2, l)} €/m²)`, `ISDE if fitted in 2027 (€${num(b.perM2, l)}/m²)`), eur(b.bedrag, l)],
        [T(l, 'Netto bij plaatsing in 2027', 'Net if fitted in 2027'), eur(netto(v.prijs, b.bedrag), l)],
      ],
      alert: a.teKlein ? T(l, `Minder dan ${num(P.isde.glas.min, l)} m² glas: geen ISDE.`, `Under ${num(P.isde.glas.min, l)} m² of glass: no ISDE.`) : a.afgetopt ? T(l, `ISDE tot ${num(P.isde.glas.max, l)} m² glas.`, `ISDE up to ${num(P.isde.glas.max, l)} m² of glass.`) : undefined,
      note: T(l, `2027 is ${voorlopig(l)}. Isolerende panelen en deuren: alleen samen met HR++-, triple- of vacuümglas.`, `2027 is ${voorlopig(l)}. Insulating panels and doors: only together with HR++, triple or vacuum glass.`),
    };
  },
});
