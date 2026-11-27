/** Accueil : netto prijs van één maatregel na ISDE, installatie in 2026 of in 2027 (regeling Staatscourant 27.11.2026). */
import { isdeWarmtepomp, isdeIsolatie, isdeGlas, netto, P, type Maatregel } from '../engine';
import { T, eur, regeling27, mcDatum, V, jaNee, maanden, aanvragen, koopVoor, type L } from './_kit';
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
      : isdeIsolatie(k as Maatregel, v.m2, { dubbel: v.tweede === 1, jaar }).bedrag;
    const a = bedrag(2026), b = bedrag(2027);
    const iso = k !== 'wp' && k !== 'hrpp' && k !== 'triple_nieuw';
    // Overgang alleen voor de warmtepomp en triple of vacuüm in nieuwe kozijnen (regeling 2027). Isolatie : het jaar van uitvoering telt.
    const overgang = (k === 'wp' || k === 'triple_nieuw') && b < a;
    return {
      head: [T(l, 'U betaalt netto, na ISDE', 'You pay net, after the ISDE grant'), eur(netto(v.prijs, a), l)],
      rows: [
        [T(l, 'U betaalt het bedrijf', 'You pay the company'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van de overheid (ISDE 2026)', 'Then back from the government (ISDE 2026)'), eur(a, l)],
        [iso ? T(l, 'Netto als het werk in 2027 gebeurt', 'Net if the work is done in 2027') : T(l, 'Netto als u pas in 2027 koopt', 'Net if you only buy in 2027'), eur(netto(v.prijs, b), l)],
      ],
      alert: iso && a === 0 ? T(l, 'Onder het minimum aantal m²: geen ISDE.', 'Below the minimum area: no ISDE.') : overgang ? `${koopVoor(l)} ${T(l, `Later kopen: ${eur(a - b, l)} minder subsidie.`, `Buying later: ${eur(a - b, l)} less grant.`)}` : undefined,
      note: k === 'spouw' ? T(l, `Spouwmuur in 2027: ${eur(P.isde.isolatie.spouw.per_m2_2027, l, 2)} per m² in plaats van ${eur(P.isde.isolatie.spouw.per_m2, l, 2)}, ${regeling27(l)}.`, `Cavity wall in 2027: ${eur(P.isde.isolatie.spouw.per_m2_2027, l, 2)} per m² instead of ${eur(P.isde.isolatie.spouw.per_m2, l, 2)}, ${regeling27(l)}.`) : iso ? T(l, `Voor deze isolatie blijft het bedrag in 2027 gelijk (regeling ${regeling27(l)}).`, `For this insulation the amount stays the same in 2027 (rules ${regeling27(l)}).`) : T(l, `De bedragen voor 2027 zijn ${regeling27(l)}.`, `The 2027 amounts are ${regeling27(l)}.`),
      sources: T(l, 'RVO, ISDE woningeigenaren en “wat wijzigt er in 2026 / 2027”.', 'RVO, ISDE for home owners and “what changes in 2026 / 2027”.'),
    };
  },
});
