/** Vloerisolatie : ISDE voor uw m², netto en besparing (Milieu Centraal per woningtype). */
import { isdeIsolatie, mc, netto, terugverdientijd, typeVan, P } from '../engine';
import { T, eur, num, V, jaren, typeOpts, jaNee, mcDatum, maanden, aanvragen, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw vloerisolatie netto?', 'What does your floor insulation cost net?'),
  cta: T(l, 'Is uw kruipruimte hoog genoeg?', 'Is your crawl space high enough?'),
  exemple: () => T(l, `${P.exemple.description.nl}; vloer van ${V.vloer_m2} m², gemiddelde prijs van Milieu Centraal (${mcDatum('mc_vloer', l)})`, `${P.exemple.description.en}; ${V.vloer_m2} m² floor, Milieu Centraal’s average price (${mcDatum('mc_vloer', l)})`),
  ensuite: aanvragen(l),
  inputs: [
    { id: 'm2', label: T(l, 'Vloeroppervlak', 'Floor area'), def: V.vloer_m2, unit: 'm²', max: 1000 },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.vloer.hoek[0], unit: '€', max: 50000 },
    { id: 'tweede', label: T(l, `Nog een maatregel binnen ${maanden} maanden?`, `Another measure within ${maanden} months?`), def: 0, options: jaNee(l), avance: true },
    { id: 'bio', label: T(l, 'Biobased materiaal?', 'Bio-based material?'), def: 0, options: jaNee(l), avance: true },
    { id: 'type', label: T(l, 'Soort woning (voor de besparing)', 'Type of house (for the saving)'), def: V.type, options: typeOpts(l), remember: 'vk-type' },
  ],
  run: (v) => {
    const x = isdeIsolatie('vloer', v.m2, { dubbel: v.tweede === 1, biobased: v.bio === 1 });
    const m = mc('vloer', typeVan(v.type));
    const n = netto(v.prijs, x.bedrag);
    const dubbel = isdeIsolatie('vloer', v.m2, { dubbel: true, biobased: v.bio === 1 }).bedrag;
    return {
      head: [T(l, 'U betaalt netto, na ISDE', 'You pay net, after the ISDE grant'), eur(n, l)],
      rows: [
        [T(l, 'U betaalt de aannemer', 'You pay the contractor'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van de overheid (ISDE)', 'Then back from the government (ISDE)'), eur(x.bedrag, l)],
        [T(l, 'Terugverdientijd', 'Payback'), jaren(terugverdientijd(n, m.m3 * V.gasprijs), l)],
      ],
      details: [
        [T(l, 'Gasbesparing per jaar (Milieu Centraal)', 'Gas saving per year (Milieu Centraal)'), `${num(m.m3, l)} m³ · ${eur(m.m3 * V.gasprijs, l)}`],
        ...(v.tweede === 1 ? [] : [[T(l, `ISDE met nog een maatregel binnen ${maanden} maanden`, `ISDE with another measure within ${maanden} months`), eur(dubbel, l)] as [string, string]]),
      ],
      alert: x.teKlein ? T(l, `Minder dan ${num(P.isde.isolatie.vloer.min, l)} m²: geen ISDE.`, `Under ${num(P.isde.isolatie.vloer.min, l)} m²: no ISDE.`) : x.afgetopt ? T(l, `ISDE tot ${num(P.isde.isolatie.vloer.max, l)} m².`, `ISDE up to ${num(P.isde.isolatie.vloer.max, l)} m².`) : undefined,
      note: T(l, `Eis: isolatiewaarde (Rd) minstens ${num(P.isde.isolatie.vloer.rd, l, 1)}, uitgevoerd door een bedrijf.`, `Requirement: insulation value (Rd) of at least ${num(P.isde.isolatie.vloer.rd, l, 1)}, fitted by a contractor.`),
    };
  },
});
