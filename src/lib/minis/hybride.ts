/** Hybride warmtepomp : besparing per jaar en terugverdientijd, met de verhoudingen uit de tabel van Milieu Centraal. */
import { hybride, isdeWarmtepomp, netto, terugverdientijd, typeVan, P, NIVEAUS } from '../engine';
import { T, eur, num, pct, V, jaren, typeOpts, mcDatum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat bespaart een hybride bij u?', 'What does a hybrid save you?'),
  cta: T(l, 'ISDE in 2026 of 2027', 'ISDE in 2026 or 2027'),
  exemple: () => T(l, `${P.exemple.description.nl}; prijzen gas en stroom van Milieu Centraal (gemiddelde ${P.mc.periode})`, `${P.exemple.description.en}; gas and power prices from Milieu Centraal (average ${P.mc.periode})`),
  inputs: [
    { id: 'gas', label: T(l, 'Gasverbruik per jaar', 'Gas use per year'), def: V.gas, unit: 'm³', max: 10000, remember: 'vk-gas' },
    { id: 'type', label: T(l, 'Soort woning', 'Type of house'), def: V.type, options: typeOpts(l) },
    { id: 'niveau', label: T(l, 'Isolatie nu', 'Insulation now'), def: 1, options: [T(l, 'Matig', 'Poor'), T(l, 'Redelijk', 'Fair'), T(l, 'Goed', 'Good')].map((label, i) => ({ value: String(i), label })) },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 100000, remember: 'vk-prijs', avance: true },
    { id: 'gasprijs', label: T(l, 'Gasprijs per m³', 'Gas price per m³'), def: V.gasprijs, unit: '€', max: 10, decimals: 2, avance: true },
    { id: 'stroomprijs', label: T(l, 'Stroomprijs per kWh', 'Power price per kWh'), def: V.stroomprijs, unit: '€', max: 5, decimals: 2, avance: true },
  ],
  run: (v) => {
    const h = hybride(typeVan(v.type), NIVEAUS[v.niveau] ?? 'redelijk', v.gas, v.gasprijs, v.stroomprijs);
    const isde = isdeWarmtepomp({ kw: P.mc.hybride.kw, aplus: false, slim: false, eerste: true, installatie: 2026, gekocht2026: true }).bedrag;
    const n = netto(v.prijs, isde);
    return {
      head: [T(l, 'Besparing per jaar', 'Saving per year'), eur(h.perJaar, l)],
      rows: [
        [T(l, 'Gas minder', 'Less gas'), `${num(h.gasMinder, l)} m³ (${pct(h.aandeel, l)})`],
        [T(l, 'Stroom erbij', 'Extra electricity'), `${num(h.stroomMeer, l)} kWh`],
        [T(l, `Netto na ISDE (${num(P.mc.hybride.kw, l)} kW, 2026)`, `Net after ISDE (${num(P.mc.hybride.kw, l)} kW, 2026)`), eur(n, l)],
        [T(l, 'Terugverdientijd', 'Payback'), jaren(terugverdientijd(n, h.perJaar), l)],
      ],
      note: T(l, `Verhouding gas en stroom uit de tabel van Milieu Centraal (${mcDatum('mc_hybride', l)}), toegepast op uw verbruik.`, `Gas-to-power ratio from Milieu Centraal’s table (${mcDatum('mc_hybride', l)}), applied to your use.`),
    };
  },
});
