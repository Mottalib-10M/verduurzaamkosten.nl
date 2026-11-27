/** Hybride warmtepomp : besparing per jaar en terugverdientijd, met de verhoudingen uit de tabel van Milieu Centraal. */
import { hybride, isdeWarmtepomp, netto, terugverdientijd, typeVan, P, NIVEAUS } from '../engine';
import { T, eur, num, pct, V, jaren, typeOpts, mcDatum, tekenVoor, pad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat bespaart een hybride bij u?', 'What does a hybrid save you?'),
  cta: T(l, 'ISDE in 2026 of 2027', 'ISDE in 2026 or 2027'),
  exemple: () => T(l, `${P.exemple.description.nl}; hybride van ${V.kw} kW, prijzen gas en stroom van Milieu Centraal (gemiddelde ${P.mc.periode})`, `${P.exemple.description.en}; a ${V.kw} kW hybrid, gas and power prices from Milieu Centraal (average ${P.mc.periode})`),
  ensuite: { texte: T(l, 'Heeft u een offerte? Reken de ISDE voor 2026 en 2027 na; na de installatie vraagt u de subsidie zelf aan bij RVO.', 'Got a quote? Check the ISDE grant for 2026 and 2027; after installation you apply for it yourself at RVO.'), lien: [T(l, 'Kosten en ISDE van uw warmtepomp', 'Cost and ISDE of your heat pump'), pad('warmtepomp-kosten', l)] },
  inputs: [
    { id: 'gas', label: T(l, 'Gasverbruik per jaar', 'Gas use per year'), def: V.gas, unit: 'm³', max: 10000, remember: 'vk-gas' },
    { id: 'type', label: T(l, 'Soort woning', 'Type of house'), def: V.type, options: typeOpts(l), remember: 'vk-type' },
    { id: 'niveau', label: T(l, 'Isolatie nu', 'Insulation now'), def: 1, options: [T(l, 'Matig', 'Poor'), T(l, 'Redelijk', 'Fair'), T(l, 'Goed', 'Good')].map((label, i) => ({ value: String(i), label })) },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.hybride.prijs, unit: '€', max: 100000, remember: 'vk-prijs', avance: true },
    { id: 'kw', label: T(l, 'Vermogen van de warmtepomp', 'Heat pump output'), help: T(l, 'Staat in uw offerte; de ISDE hangt ervan af', 'In your quote; the ISDE grant depends on it'), def: V.kw, unit: 'kW', max: 70, decimals: 1, remember: 'vk-kw', avance: true },
    { id: 'gasprijs', label: T(l, 'Gasprijs per m³', 'Gas price per m³'), def: V.gasprijs, unit: '€', max: 10, decimals: 2, avance: true, remember: 'vk-gasprijs' },
    { id: 'stroomprijs', label: T(l, 'Stroomprijs per kWh', 'Power price per kWh'), def: V.stroomprijs, unit: '€', max: 5, decimals: 2, avance: true, remember: 'vk-stroomprijs' },
  ],
  run: (v) => {
    const h = hybride(typeVan(v.type), NIVEAUS[v.niveau] ?? 'redelijk', v.gas, v.gasprijs, v.stroomprijs);
    const wp = { kw: v.kw, aplus: false, slim: false, eerste: true };
    const isde = isdeWarmtepomp({ ...wp, installatie: 2026, gekocht2026: true }).bedrag;
    const later = isdeWarmtepomp({ ...wp, installatie: 2027, gekocht2026: false }).bedrag;
    const n = netto(v.prijs, isde);
    return {
      head: [T(l, 'Besparing per jaar', 'Saving per year'), eur(h.perJaar, l)],
      rows: [
        [T(l, 'U betaalt de installateur', 'You pay the installer'), eur(v.prijs, l)],
        [T(l, `Daarna terug van RVO (ISDE 2026, ${num(v.kw, l, 1)} kW)`, `Then back from RVO (ISDE 2026, ${num(v.kw, l, 1)} kW)`), eur(isde, l)],
        [T(l, 'Terugverdientijd', 'Payback'), jaren(terugverdientijd(n, h.perJaar), l)],
      ],
      alert: later < isde ? `${tekenVoor(l)} ${T(l, `Later kopen: ${eur(isde - later, l)} minder subsidie (2027 is voorlopig).`, `Buying later: ${eur(isde - later, l)} less grant (2027 is provisional).`)}` : undefined,
      details: [
        [T(l, 'Gas minder', 'Less gas'), `${num(h.gasMinder, l)} m³ (${pct(h.aandeel, l)})`],
        [T(l, 'Stroom erbij', 'Extra electricity'), `${num(h.stroomMeer, l)} kWh`],
        [T(l, 'Netto na ISDE', 'Net after ISDE'), eur(n, l)],
      ],
      note: T(l, `Verhouding gas en stroom uit de tabel van Milieu Centraal (${mcDatum('mc_hybride', l)}), toegepast op uw verbruik.`, `Gas-to-power ratio from Milieu Centraal’s table (${mcDatum('mc_hybride', l)}), applied to your use.`),
    };
  },
});
