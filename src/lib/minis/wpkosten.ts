/** Warmtepomp lucht-water (ook hybride) : ISDE en netto prijs bij installatie in 2026, of in 2027 met en zonder aankoop in 2026. */
import { isdeWarmtepomp, netto, P } from '../engine';
import { T, eur, V, jaNee, voorlopig, uiterlijk, mcDatum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Uw warmtepomp: 2026 of 2027?', 'Your heat pump: 2026 or 2027?'),
  cta: T(l, 'Bespaart een hybride genoeg?', 'Does a hybrid save enough?'),
  exemple: () => T(l, `${P.exemple.description.nl}; hybride van ${V.kw} kW tegen de gemiddelde prijs van Milieu Centraal (${mcDatum('mc_hybride', l)})`, `${P.exemple.description.en}; a ${V.kw} kW hybrid at Milieu Centraal’s average price (${mcDatum('mc_hybride', l)})`),
  inputs: [
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 200000, remember: 'vk-prijs' },
    { id: 'kw', label: T(l, 'Vermogen van de warmtepomp', 'Heat pump output'), help: T(l, 'Staat in uw offerte, of in de lijst met warmtepompen van RVO (Meldcodelijst)', 'In your quote, or on RVO’s heat pump list (Meldcodelijst)'), def: V.kw, unit: 'kW', max: 70, decimals: 1 },
    { id: 'aplus', label: T(l, 'Energielabel A+++?', 'A+++ energy label?'), def: 0, options: jaNee(l), avance: true },
    { id: 'slim', label: T(l, 'Slimme aansturing (EEBus, S2 of Matter)?', 'Smart control (EEBus, S2 or Matter)?'), def: 0, options: jaNee(l), avance: true },
    { id: 'eerste', label: T(l, 'Uw eerste warmtepomp?', 'Your first heat pump?'), def: 1, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const b = { kw: v.kw, aplus: v.aplus === 1, slim: v.slim === 1, eerste: v.eerste === 1 };
    const a = isdeWarmtepomp({ ...b, installatie: 2026, gekocht2026: true });
    const o = isdeWarmtepomp({ ...b, installatie: 2027, gekocht2026: true });
    const n = isdeWarmtepomp({ ...b, installatie: 2027, gekocht2026: false });
    const later = n.tweedeOnbekend ? T(l, 'niet gepubliceerd', 'not published') : eur(netto(v.prijs, n.bedrag), l);
    return {
      head: [T(l, 'Netto bij installatie in 2026', 'Net if installed in 2026'), eur(netto(v.prijs, a.bedrag), l)],
      rows: [
        [T(l, 'ISDE in 2026', 'ISDE in 2026'), eur(a.bedrag, l)],
        [T(l, `Gekocht uiterlijk ${uiterlijk(l)}, geplaatst in 2027`, `Bought by ${uiterlijk(l)}, installed in 2027`), eur(netto(v.prijs, o.bedrag), l)],
        [T(l, 'Gekocht en geplaatst in 2027 (voorlopig)', 'Bought and installed in 2027 (provisional)'), later],
      ],
      alert: n.bedrag < a.bedrag && !n.tweedeOnbekend ? T(l, `Wachten tot 2027 kost u ${eur(a.bedrag - n.bedrag, l)} subsidie, tenzij u uiterlijk ${uiterlijk(l)} koopt.`, `Waiting until 2027 costs you ${eur(a.bedrag - n.bedrag, l)} in grant, unless you buy by ${uiterlijk(l)}.`) : undefined,
      note: T(l, `Alleen lucht-water en hybride. Water-water en bodem: zie het bedrag van uw model in de Meldcodelijst. 2027 is ${voorlopig(l)}.`, `Air-to-water and hybrid only. Water-to-water and ground source: see your model’s amount in the RVO list. 2027 is ${voorlopig(l)}.`),
      details: [[T(l, 'Startbedrag 2026', 'Base amount 2026'), eur(a.start, l)], [T(l, 'Bedrag voor het vermogen 2026', 'Amount for the output 2026'), eur(a.perKw, l)], [T(l, 'Bonus A+++ / slim in 2027', 'A+++ / smart bonus in 2027'), `${eur(n.label, l)} / ${eur(n.slim, l)}`]],
      sources: T(l, 'RVO, “ISDE: wat wijzigt er in 2026” en “in 2027”; Meldcodelijst.', 'RVO, “ISDE: what changes in 2026” and “in 2027”; heat pump list.'),
    };
  },
});
