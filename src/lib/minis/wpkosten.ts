/** Warmtepomp lucht-water (ook hybride) : ISDE en netto prijs bij installatie in 2026, of in 2027 met en zonder aankoop in 2026. */
import { isdeWarmtepomp, netto, P } from '../engine';
import { T, eur, V, jaNee, regeling27, mcDatum, aanvragen, koopVoor, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Uw warmtepomp: 2026 of 2027?', 'Your heat pump: 2026 or 2027?'),
  cta: T(l, 'Bespaart een hybride genoeg?', 'Does a hybrid save enough?'),
  exemple: () => T(l, `Voorbeeld: hybride warmtepomp van ${V.kw} kW tegen de gemiddelde prijs van Milieu Centraal (${mcDatum('mc_hybride', l)})`, `Example: a ${V.kw} kW hybrid heat pump at Milieu Centraal’s average price (${mcDatum('mc_hybride', l)})`),
  ensuite: aanvragen(l, 'isde_wp'),
  inputs: [
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 200000, remember: 'vk-prijs' },
    { id: 'kw', label: T(l, 'Vermogen van de warmtepomp', 'Heat pump output'), help: T(l, 'Staat in uw offerte, of in de lijst van RVO met het bedrag per model (Meldcodelijst)', 'In your quote, or on RVO’s list of amounts per model (Meldcodelijst)'), def: V.kw, unit: 'kW', max: 70, decimals: 1, remember: 'vk-kw' },
    { id: 'aplus', label: T(l, 'Heeft de warmtepomp zelf label A+++?', 'Does the heat pump itself have an A+++ label?'), help: T(l, `Het label van het apparaat, niet van uw huis. Ja: ${eur(P.isde.warmtepomp['2026'].label_bonus, l)} meer subsidie (${eur(P.isde.warmtepomp['2027'].label_bonus, l)} als u in 2027 koopt).`, `The appliance’s label, not your home’s. Yes: ${eur(P.isde.warmtepomp['2026'].label_bonus, l)} more grant (${eur(P.isde.warmtepomp['2027'].label_bonus, l)} if you buy in 2027).`), def: 0, options: jaNee(l), avance: true },
    { id: 'slim', label: T(l, 'Slimme aansturing (EEBus, S2 of Matter)?', 'Smart control (EEBus, S2 or Matter)?'), help: T(l, `Staat in de productinformatie. Ja: ${eur(P.isde.warmtepomp['2027'].slim_bonus, l)} meer, alleen als u in 2027 koopt.`, `In the product information. Yes: ${eur(P.isde.warmtepomp['2027'].slim_bonus, l)} more, only if you buy in 2027.`), def: 0, options: jaNee(l), avance: true },
    { id: 'eerste', label: T(l, 'Uw eerste warmtepomp?', 'Your first heat pump?'), help: T(l, `Nee: geen startbedrag, alleen ${eur(P.isde.warmtepomp['2026'].tweede_per_kw, l)} per kW (2026).`, `No: no base amount, only ${eur(P.isde.warmtepomp['2026'].tweede_per_kw, l)} per kW (2026).`), def: 1, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const b = { kw: v.kw, aplus: v.aplus === 1, slim: v.slim === 1, eerste: v.eerste === 1 };
    const a = isdeWarmtepomp({ ...b, installatie: 2026, gekocht2026: true });
    const n = isdeWarmtepomp({ ...b, installatie: 2027, gekocht2026: false });
    const later = n.tweedeOnbekend ? T(l, 'zie RVO', 'see RVO') : eur(netto(v.prijs, n.bedrag), l);
    return {
      head: [T(l, 'U betaalt netto, na ISDE', 'You pay net, after the ISDE grant'), eur(netto(v.prijs, a.bedrag), l)],
      rows: [
        [T(l, 'U betaalt de installateur', 'You pay the installer'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van de overheid (ISDE 2026)', 'Then back from the government (ISDE 2026)'), eur(a.bedrag, l)],
        [T(l, 'Netto als u pas in 2027 koopt', 'Net if you only buy in 2027'), later],
      ],
      alert: n.bedrag < a.bedrag && !n.tweedeOnbekend ? `${koopVoor(l)} ${T(l, `Later kopen kost u ${eur(a.bedrag - n.bedrag, l)} subsidie.`, `Buying later costs you ${eur(a.bedrag - n.bedrag, l)} in grant.`)}` : undefined,
      note: T(l, `Alleen lucht-water en hybride; voor water-water en bodem staat het bedrag per model in de Meldcodelijst. De bedragen voor 2027 zijn ${regeling27(l)}.`, `Air-to-water and hybrid only; for water-to-water and ground source the amount per model is on RVO’s list. The 2027 amounts are ${regeling27(l)}.`),
      details: [[T(l, 'Startbedrag 2026', 'Base amount 2026'), eur(a.start, l)], [T(l, 'Bedrag voor het vermogen 2026', 'Amount for the output 2026'), eur(a.perKw, l)], [T(l, 'Bonus A+++ / slim in 2027', 'A+++ / smart bonus in 2027'), `${eur(n.label, l)} / ${eur(n.slim, l)}`]],
      sources: T(l, 'RVO, “ISDE: wat wijzigt er in 2026” en “in 2027”; Meldcodelijst.', 'RVO, “ISDE: what changes in 2026” and “in 2027”; heat pump list.'),
    };
  },
});
