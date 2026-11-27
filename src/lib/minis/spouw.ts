/** Spouwmuurisolatie : ISDE voor uw m², netto prijs en terugverdientijd. */
import { isdeIsolatie, mc, netto, terugverdientijd, typeVan, P } from '../engine';
import { T, eur, num, V, jaren, typeOpts, jaNee, mcDatum, maanden, aanvragen, regeling27, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw spouwmuur netto?', 'What does your cavity wall cost net?'),
  cta: T(l, 'ISDE voor twee maatregelen', 'ISDE for two measures'),
  exemple: () => T(l, `${P.exemple.description.nl}; ${V.spouw_m2} m² gevel, gemiddelde prijs van Milieu Centraal (${mcDatum('mc_spouw', l)})`, `${P.exemple.description.en}; ${V.spouw_m2} m² of wall, Milieu Centraal’s average price (${mcDatum('mc_spouw', l)})`),
  ensuite: aanvragen(l),
  inputs: [
    { id: 'm2', label: T(l, 'Te isoleren muur', 'Wall to insulate'), def: V.spouw_m2, unit: 'm²', max: 1000 },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.spouw.hoek[0], unit: '€', max: 50000 },
    { id: 'tweede', label: T(l, `Nog een maatregel binnen ${maanden} maanden?`, `Another measure within ${maanden} months?`), def: 0, options: jaNee(l), avance: true },
    { id: 'bio', label: T(l, 'Biobased materiaal?', 'Bio-based material?'), def: 0, options: jaNee(l), avance: true },
    { id: 'type', label: T(l, 'Soort woning (voor de besparing)', 'Type of house (for the saving)'), def: V.type, options: typeOpts(l), remember: 'vk-type' },
  ],
  run: (v) => {
    const x = isdeIsolatie('spouw', v.m2, { dubbel: v.tweede === 1, biobased: v.bio === 1 });
    const m = mc('spouw', typeVan(v.type));
    const n = netto(v.prijs, x.bedrag);
    const dubbel = isdeIsolatie('spouw', v.m2, { dubbel: true, biobased: v.bio === 1 }).bedrag;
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
      alert: x.teKlein ? T(l, `Minder dan ${num(P.isde.isolatie.spouw.min, l)} m²: geen ISDE.`, `Under ${num(P.isde.isolatie.spouw.min, l)} m²: no ISDE.`) : x.afgetopt ? T(l, `ISDE tot ${num(P.isde.isolatie.spouw.max, l)} m².`, `ISDE up to ${num(P.isde.isolatie.spouw.max, l)} m².`) : undefined,
      note: T(l, `Gebeurt het werk in 2027, dan is de ISDE hoger: ${eur(P.isde.isolatie.spouw.per_m2_2027, l)} per m² (${regeling27(l)}). Eis: isolatiewaarde (Rd) minstens ${num(P.isde.isolatie.spouw.rd, l, 1)}. UF-schuim krijgt geen ISDE meer.`, `If the work is done in 2027, the grant is higher: ${eur(P.isde.isolatie.spouw.per_m2_2027, l)} per m² (${regeling27(l)}). Requirement: insulation value (Rd) of at least ${num(P.isde.isolatie.spouw.rd, l, 1)}. UF foam no longer qualifies.`),
    };
  },
});
