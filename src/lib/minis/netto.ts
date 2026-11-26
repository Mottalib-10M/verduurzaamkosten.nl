/** Accueil : netto prijs van één maatregel na ISDE, installatie in 2026 of in 2027 (voorlopig). */
import { isdeWarmtepomp, isdeIsolatie, isdeGlas, netto, P, type Maatregel } from '../engine';
import { T, eur, voorlopig, mcDatum, V, jaNee, uiterlijk, maanden, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const KEUZE = ['wp', 'spouw', 'gevel', 'dak', 'zolder', 'vloer', 'bodem', 'hrpp', 'triple_nieuw'] as const;
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw maatregel netto, na subsidie (ISDE)?', 'What does your upgrade cost after the ISDE grant?'),
  cta: T(l, 'Alle ISDE-regels voor een combinatie', 'All ISDE rules for a combination'),
  exemple: () => T(l, `${P.exemple.description.nl}; hybride warmtepomp van ${V.kw} kW tegen de gemiddelde prijs van Milieu Centraal (${mcDatum('mc_hybride', l)})`, `${P.exemple.description.en}; a ${V.kw} kW hybrid heat pump at Milieu Centraal’s average price (${mcDatum('mc_hybride', l)})`),
  inputs: [
    { id: 'wat', label: T(l, 'Welke maatregel?', 'Which upgrade?'), def: 0, options: [
      T(l, 'Warmtepomp lucht-water of hybride', 'Air-to-water or hybrid heat pump'), T(l, 'Spouwmuurisolatie', 'Cavity wall insulation'), T(l, 'Gevelisolatie', 'Facade insulation'), T(l, 'Dakisolatie', 'Roof insulation'),
      T(l, 'Zoldervloerisolatie', 'Attic floor insulation'), T(l, 'Vloerisolatie', 'Floor insulation'), T(l, 'Bodemisolatie', 'Crawl-space ground insulation'), T(l, 'HR++-glas', 'HR++ glazing'), T(l, 'Triple glas in nieuwe kozijnen', 'Triple glazing in new frames')].map((label, i) => ({ value: String(i), label })) },
    { id: 'hoeveel', label: T(l, 'Vermogen (kW) of oppervlakte (m²)', 'Output (kW) or area (m²)'), def: V.kw, max: 500, decimals: 1, help: T(l, 'kW voor een warmtepomp, m² voor isolatie of glas', 'kW for a heat pump, m² for insulation or glazing') },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 200000, remember: 'vk-prijs' },
    { id: 'tweede', label: T(l, `Nog een maatregel binnen ${maanden} maanden?`, `Another upgrade within ${maanden} months?`), def: 0, options: jaNee(l), avance: true, showIf: (v) => v.wat >= 1 && v.wat <= 6 },
  ],
  run: (v) => {
    const k = KEUZE[v.wat] ?? 'wp';
    const bedrag = (jaar: 2026 | 2027) => k === 'wp' ? isdeWarmtepomp({ kw: v.hoeveel, aplus: false, slim: false, eerste: true, installatie: jaar, gekocht2026: false }).bedrag
      : k === 'hrpp' || k === 'triple_nieuw' ? isdeGlas(k, v.hoeveel, jaar, false).bedrag
      : isdeIsolatie(k as Maatregel, v.hoeveel, { dubbel: v.tweede === 1 }).bedrag;
    const a = bedrag(2026), b = bedrag(2027);
    const iso = k !== 'wp' && k !== 'hrpp' && k !== 'triple_nieuw';
    return {
      head: [T(l, 'Netto bij installatie in 2026', 'Net if installed in 2026'), eur(netto(v.prijs, a), l)],
      rows: [
        [T(l, 'ISDE bij installatie in 2026', 'ISDE if installed in 2026'), eur(a, l)],
        [iso ? T(l, 'ISDE in 2027', 'ISDE in 2027') : T(l, 'ISDE in 2027 (voorlopig)', 'ISDE in 2027 (provisional)'), iso ? T(l, 'niet definitief', 'not final') : eur(b, l)],
        [T(l, 'Netto in 2027', 'Net in 2027'), iso ? T(l, 'niet definitief', 'not final') : eur(netto(v.prijs, b), l)],
      ],
      alert: iso && a === 0 ? T(l, 'Onder het minimum aantal m²: geen ISDE.', 'Below the minimum area: no ISDE.') : undefined,
      note: iso ? T(l, 'RVO noemt voor isolatie geen wijziging in 2027, maar de regeling 2027 is nog niet definitief.', 'RVO lists no change for insulation in 2027, but the 2027 rules are not final yet.') : T(l, `2027 is ${voorlopig(l)}. Gekocht uiterlijk ${uiterlijk(l)} en in 2027 geplaatst: bedrag van 2026.`, `2027 is ${voorlopig(l)}. Bought by ${uiterlijk(l)} and installed in 2027: the 2026 amount.`),
      sources: T(l, 'RVO, ISDE woningeigenaren en “wat wijzigt er in 2026 / 2027”.', 'RVO, ISDE for home owners and “what changes in 2026 / 2027”.'),
    };
  },
});
