/** Warmtepomp lucht-water (ook hybride) : ISDE en netto prijs bij installatie in 2026, of in 2027 met en zonder aankoop in 2026. */
import { isdeWarmtepomp, netto, P } from '../engine';
import { T, eur, V, jaNee, voorlopig, mcDatum, aanvragen, tekenVoor, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Uw warmtepomp: 2026 of 2027?', 'Your heat pump: 2026 or 2027?'),
  cta: T(l, 'Bespaart een hybride genoeg?', 'Does a hybrid save enough?'),
  exemple: () => T(l, `Voorbeeld: hybride warmtepomp van ${V.kw} kW tegen de gemiddelde prijs van Milieu Centraal (${mcDatum('mc_hybride', l)})`, `Example: a ${V.kw} kW hybrid heat pump at Milieu Centraal’s average price (${mcDatum('mc_hybride', l)})`),
  ensuite: aanvragen(l, 'isde_wp'),
  inputs: [
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 200000, remember: 'vk-prijs' },
    { id: 'kw', label: T(l, 'Vermogen van de warmtepomp', 'Heat pump output'), help: T(l, 'Staat in uw offerte, of in de lijst van RVO met het bedrag per model (Meldcodelijst)', 'In your quote, or on RVO’s list of amounts per model (Meldcodelijst)'), def: V.kw, unit: 'kW', max: 70, decimals: 1, remember: 'vk-kw' },
    { id: 'aplus', label: T(l, 'Heeft de warmtepomp zelf label A+++?', 'Does the heat pump itself have an A+++ label?'), help: T(l, 'Het energielabel van het apparaat, niet dat van uw huis', 'The appliance’s energy label, not your home’s'), def: 0, options: jaNee(l), avance: true },
    { id: 'slim', label: T(l, 'Slimme aansturing (EEBus, S2 of Matter)?', 'Smart control (EEBus, S2 or Matter)?'), help: T(l, 'Staat in de productinformatie; telt pas vanaf 2027', 'In the product information; only counts from 2027'), def: 0, options: jaNee(l), avance: true },
    { id: 'eerste', label: T(l, 'Uw eerste warmtepomp?', 'Your first heat pump?'), def: 1, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const b = { kw: v.kw, aplus: v.aplus === 1, slim: v.slim === 1, eerste: v.eerste === 1 };
    const a = isdeWarmtepomp({ ...b, installatie: 2026, gekocht2026: true });
    const n = isdeWarmtepomp({ ...b, installatie: 2027, gekocht2026: false });
    const later = n.tweedeOnbekend ? T(l, 'niet gepubliceerd', 'not published') : eur(netto(v.prijs, n.bedrag), l);
    return {
      head: [T(l, 'U betaalt netto, na ISDE', 'You pay net, after the ISDE grant'), eur(netto(v.prijs, a.bedrag), l)],
      rows: [
        [T(l, 'U betaalt de installateur', 'You pay the installer'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van RVO (ISDE 2026)', 'Then back from RVO (ISDE 2026)'), eur(a.bedrag, l)],
        [T(l, 'Netto als u pas in 2027 koopt (voorlopig)', 'Net if you only buy in 2027 (provisional)'), later],
      ],
      alert: n.bedrag < a.bedrag && !n.tweedeOnbekend ? `${tekenVoor(l)} ${T(l, `Later kopen kost u ${eur(a.bedrag - n.bedrag, l)} subsidie.`, `Buying later costs you ${eur(a.bedrag - n.bedrag, l)} in grant.`)}` : undefined,
      note: T(l, `Alleen lucht-water en hybride; voor water-water en bodem staat het bedrag per model in de Meldcodelijst. 2027 is ${voorlopig(l)}.`, `Air-to-water and hybrid only; for water-to-water and ground source the amount per model is on RVO’s list. 2027 is ${voorlopig(l)}.`),
      details: [[T(l, 'Startbedrag 2026', 'Base amount 2026'), eur(a.start, l)], [T(l, 'Bedrag voor het vermogen 2026', 'Amount for the output 2026'), eur(a.perKw, l)], [T(l, 'Bonus A+++ / slim in 2027 (voorlopig)', 'A+++ / smart bonus in 2027 (provisional)'), `${eur(n.label, l)} / ${eur(n.slim, l)}`]],
      sources: T(l, 'RVO, “ISDE: wat wijzigt er in 2026” en “in 2027”; Meldcodelijst.', 'RVO, “ISDE: what changes in 2026” and “in 2027”; heat pump list.'),
    };
  },
});
