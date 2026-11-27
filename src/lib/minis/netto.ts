/** Accueil : netto prijs van één maatregel na ISDE, installatie in 2026 of in 2027 (voorlopig). */
import { isdeWarmtepomp, isdeIsolatie, isdeGlas, netto, P, type Maatregel } from '../engine';
import { T, eur, voorlopig, mcDatum, V, jaNee, maanden, aanvragen, tekenVoor, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const KEUZE = ['wp', 'spouw', 'gevel', 'dak', 'zolder', 'vloer', 'bodem', 'hrpp', 'triple_nieuw'] as const;
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw maatregel netto, na subsidie (ISDE)?', 'What does your upgrade cost after the ISDE grant?'),
  cta: T(l, 'Alle ISDE-regels voor een combinatie', 'All ISDE rules for a combination'),
  exemple: () => T(l, `Voorbeeld: hybride warmtepomp van ${V.kw} kW tegen de gemiddelde prijs van Milieu Centraal (${mcDatum('mc_hybride', l)})`, `Example: a ${V.kw} kW hybrid heat pump at Milieu Centraal’s average price (${mcDatum('mc_hybride', l)})`),
  ensuite: aanvragen(l, 'isde_woning'),
  inputs: [
    { id: 'wat', label: T(l, 'Welke maatregel?', 'Which upgrade?'), def: 0, options: [
      T(l, 'Warmtepomp lucht-water of hybride', 'Air-to-water or hybrid heat pump'), T(l, 'Spouwmuurisolatie', 'Cavity wall insulation'), T(l, 'Gevelisolatie', 'Facade insulation'), T(l, 'Dakisolatie', 'Roof insulation'),
      T(l, 'Zoldervloerisolatie', 'Attic floor insulation'), T(l, 'Vloerisolatie', 'Floor insulation'), T(l, 'Bodemisolatie', 'Crawl-space ground insulation'), T(l, 'HR++-glas', 'HR++ glazing'), T(l, 'Triple glas in nieuwe kozijnen', 'Triple glazing in new frames')].map((label, i) => ({ value: String(i), label })) },
    { id: 'kw', label: T(l, 'Vermogen van de warmtepomp', 'Heat pump output'), def: V.kw, unit: 'kW', max: 70, decimals: 1, help: T(l, 'Staat in uw offerte', 'In your quote'), remember: 'vk-kw', showIf: (v) => v.wat === 0 },
    { id: 'm2', label: T(l, 'Oppervlakte', 'Area'), def: V.spouw_m2, unit: 'm²', max: 1000, help: T(l, 'Staat in uw offerte', 'In your quote'), showIf: (v) => v.wat !== 0 },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 200000, remember: 'vk-prijs' },
    { id: 'tweede', label: T(l, `Nog een maatregel binnen ${maanden} maanden?`, `Another upgrade within ${maanden} months?`), def: 0, options: jaNee(l), avance: true, showIf: (v) => v.wat >= 1 && v.wat <= 6 },
  ],
  run: (v) => {
    const k = KEUZE[v.wat] ?? 'wp';
    const bedrag = (jaar: 2026 | 2027) => k === 'wp' ? isdeWarmtepomp({ kw: v.kw, aplus: false, slim: false, eerste: true, installatie: jaar, gekocht2026: false }).bedrag
      : k === 'hrpp' || k === 'triple_nieuw' ? isdeGlas(k, v.m2, jaar, false).bedrag
      : isdeIsolatie(k as Maatregel, v.m2, { dubbel: v.tweede === 1 }).bedrag;
    const a = bedrag(2026), b = bedrag(2027);
    const iso = k !== 'wp' && k !== 'hrpp' && k !== 'triple_nieuw';
    // Overgang alleen voor de warmtepomp en triple of vacuüm in nieuwe kozijnen (RVO, voornemen 2027).
    const overgang = (k === 'wp' || k === 'triple_nieuw') && b < a;
    return {
      head: [T(l, 'U betaalt netto, na ISDE', 'You pay net, after the ISDE grant'), eur(netto(v.prijs, a), l)],
      rows: [
        [T(l, 'U betaalt het bedrijf', 'You pay the company'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van RVO (ISDE 2026)', 'Then back from RVO (ISDE 2026)'), eur(a, l)],
        [T(l, 'Netto als u pas in 2027 koopt', 'Net if you only buy in 2027'), iso ? T(l, 'nog niet bekend', 'not known yet') : `${eur(netto(v.prijs, b), l)} (${T(l, 'voorlopig', 'provisional')})`],
      ],
      alert: iso && a === 0 ? T(l, 'Onder het minimum aantal m²: geen ISDE.', 'Below the minimum area: no ISDE.') : overgang ? `${tekenVoor(l)} ${T(l, `Later kopen: ${eur(a - b, l)} minder subsidie.`, `Buying later: ${eur(a - b, l)} less grant.`)}` : undefined,
      note: iso ? T(l, 'RVO noemt voor isolatie geen wijziging in 2027, maar de regeling 2027 is nog niet definitief.', 'RVO lists no change for insulation in 2027, but the 2027 rules are not final yet.') : T(l, `2027 is ${voorlopig(l)}.`, `2027 is ${voorlopig(l)}.`),
      sources: T(l, 'RVO, ISDE woningeigenaren en “wat wijzigt er in 2026 / 2027”.', 'RVO, ISDE for home owners and “what changes in 2026 / 2027”.'),
    };
  },
});
