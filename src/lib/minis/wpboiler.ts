/** Warmtepompboiler : kosten van warm water per jaar met de cv-ketel tegenover de boiler. Stroomverbruik en prijs van de lezer. */
import { warmwater, netto, terugverdientijd, P } from '../engine';
import { T, eur, V, jaren, aanvragen, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Warm water: cv-ketel of warmtepompboiler?', 'Hot water: gas boiler or heat-pump water heater?'),
  cta: T(l, 'ISDE voor uw warmtepomp', 'ISDE for your heat pump'),
  exemple: () => T(l, `Voorbeeld: gemiddeld huishouden, ${V.personen} personen, gas voor warm water volgens Milieu Centraal`, `Example: an average household of ${V.personen}, gas for hot water per Milieu Centraal`),
  ensuite: { ...aanvragen(l, 'isde_wp'), texte: `${T(l, 'Zoek het ISDE-bedrag van uw model op in de Meldcodelijst van RVO.', 'Look up your model’s ISDE amount on RVO’s heat pump list (Meldcodelijst).')} ${aanvragen(l).texte}` },
  inputs: [
    { id: 'gaswater', label: T(l, 'Gas voor warm water per jaar', 'Gas for hot water per year'), def: P.mc.warmwater_m3, unit: 'm³', max: 3000, help: T(l, 'Gemiddeld huishouden volgens Milieu Centraal', 'Average household per Milieu Centraal') },
    { id: 'kwh', label: T(l, 'Stroomverbruik van de boiler per jaar', 'Water heater’s power use per year'), def: 0, unit: 'kWh', max: 10000, help: T(l, 'Op het energielabel of de productkaart (kWh/jaar)', 'On the energy label or product sheet (kWh/year)') },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: 0, unit: '€', max: 50000 },
    { id: 'isde', label: T(l, 'ISDE volgens de Meldcodelijst', 'ISDE per the RVO heat pump list'), def: P.isde.meldcode_boiler.j2026, unit: '€', max: 5000, avance: true },
    { id: 'gasprijs', label: T(l, 'Gasprijs per m³', 'Gas price per m³'), def: V.gasprijs, unit: '€', max: 10, decimals: 2, avance: true, remember: 'vk-gasprijs' },
    { id: 'stroomprijs', label: T(l, 'Stroomprijs per kWh', 'Power price per kWh'), def: V.stroomprijs, unit: '€', max: 5, decimals: 2, avance: true, remember: 'vk-stroomprijs' },
  ],
  run: (v) => {
    if (!(v.kwh > 0) || !(v.prijs > 0)) return { vide: true, head: [T(l, 'Nog twee getallen nodig', 'Two figures still needed'), T(l, 'Vul het stroomverbruik van de boiler en de prijs uit uw offerte in.', 'Enter the water heater’s power use and the price in your quote.')], rows: [] };
    const w = warmwater(v.gaswater, v.gasprijs, v.kwh, v.stroomprijs);
    const n = netto(v.prijs, v.isde);
    return {
      head: [T(l, 'Verschil per jaar', 'Difference per year'), eur(w.verschil, l)],
      rows: [
        [T(l, 'U betaalt de installateur', 'You pay the installer'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van de overheid (ISDE)', 'Then back from the government (ISDE)'), eur(v.isde, l)],
        [T(l, 'Terugverdientijd', 'Payback'), jaren(terugverdientijd(n, w.verschil), l)],
      ],
      details: [
        [T(l, 'Warm water per jaar, cv-ketel · warmtepompboiler', 'Hot water per year, gas boiler · heat-pump heater'), `${eur(w.ketel, l)} · ${eur(w.boiler, l)}`],
        [T(l, 'Netto prijs na ISDE', 'Net price after ISDE'), eur(n, l)],
      ],
      note: T(l, 'Het vastrecht voor gas blijft: de cv-ketel verwarmt het huis nog.', 'The fixed gas charge stays: the gas boiler still heats the house.'),
    };
  },
});
