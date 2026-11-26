/** Spouwmuurisolatie : ISDE voor uw m², netto prijs en terugverdientijd. */
import { isdeIsolatie, mc, netto, terugverdientijd, typeVan, P } from '../engine';
import { T, eur, num, V, jaren, typeOpts, jaNee, mcDatum, maanden, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw spouwmuur netto?', 'What does your cavity wall cost net?'),
  cta: T(l, 'ISDE voor twee maatregelen', 'ISDE for two measures'),
  exemple: () => T(l, `${P.exemple.description.nl}; ${V.spouw_m2} m² gevel, gemiddelde prijs van Milieu Centraal (${mcDatum('mc_spouw', l)})`, `${P.exemple.description.en}; ${V.spouw_m2} m² of wall, Milieu Centraal’s average price (${mcDatum('mc_spouw', l)})`),
  inputs: [
    { id: 'm2', label: T(l, 'Te isoleren muur', 'Wall to insulate'), def: V.spouw_m2, unit: 'm²', max: 1000 },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.spouw.hoek[0], unit: '€', max: 50000 },
    { id: 'tweede', label: T(l, `Nog een maatregel binnen ${maanden} maanden?`, `Another measure within ${maanden} months?`), def: 0, options: jaNee(l), avance: true },
    { id: 'bio', label: T(l, 'Biobased materiaal?', 'Bio-based material?'), def: 0, options: jaNee(l), avance: true },
    { id: 'type', label: T(l, 'Soort woning (voor de besparing)', 'Type of house (for the saving)'), def: V.type, options: typeOpts(l), avance: true },
  ],
  run: (v) => {
    const x = isdeIsolatie('spouw', v.m2, { dubbel: v.tweede === 1, biobased: v.bio === 1 });
    const m = mc('spouw', typeVan(v.type));
    const n = netto(v.prijs, x.bedrag);
    return {
      head: [T(l, 'Netto na ISDE', 'Net after ISDE'), eur(n, l)],
      rows: [
        [T(l, 'ISDE', 'ISDE'), eur(x.bedrag, l)],
        [T(l, 'Gasbesparing (Milieu Centraal)', 'Gas saving (Milieu Centraal)'), `${num(m.m3, l)} m³ · ${eur(m.m3 * V.gasprijs, l)}`],
        [T(l, 'Terugverdientijd', 'Payback'), jaren(terugverdientijd(n, m.m3 * V.gasprijs), l)],
      ],
      alert: x.teKlein ? T(l, `Minder dan ${num(P.isde.isolatie.spouw.min, l)} m²: geen ISDE.`, `Under ${num(P.isde.isolatie.spouw.min, l)} m²: no ISDE.`) : x.afgetopt ? T(l, `ISDE tot ${num(P.isde.isolatie.spouw.max, l)} m².`, `ISDE up to ${num(P.isde.isolatie.spouw.max, l)} m².`) : undefined,
      note: T(l, `Eis: isolatiewaarde (Rd) minstens ${num(P.isde.isolatie.spouw.rd, l, 1)}. UF-schuim krijgt geen ISDE meer.`, `Requirement: insulation value (Rd) of at least ${num(P.isde.isolatie.spouw.rd, l, 1)}. UF foam no longer qualifies.`),
    };
  },
});
