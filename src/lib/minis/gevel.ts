/** Gevel zonder spouw : buitenkant of voorzetwand binnen. ISDE gevel, netto, besparing per m² afgeleid uit Milieu Centraal (hoekwoning). */
import { isdeIsolatie, netto, terugverdientijd, P } from '../engine';
import { T, eur, num, V, jaren, jaNee, maanden, mcDatum, aanvragen, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Buitenkant of binnenkant: wat kost het netto?', 'Outside or inside: what does it cost net?'),
  cta: T(l, 'Heeft u wel een spouw?', 'Do you have a cavity after all?'),
  exemple: () => T(l, `${P.exemple.description.nl}; gevel van ${V.gevel_m2} m² aan de buitenkant, gemiddelde prijs van Milieu Centraal (${mcDatum('mc_gevel', l)})`, `${P.exemple.description.en}; ${V.gevel_m2} m² of facade insulated outside, Milieu Centraal’s average price (${mcDatum('mc_gevel', l)})`),
  ensuite: aanvragen(l),
  inputs: [
    { id: 'methode', label: T(l, 'Hoe isoleren?', 'How to insulate?'), def: 0, choisir: T(l, 'Kies de methode', 'Choose the method'), options: [{ value: '1', label: T(l, 'Buitenkant', 'Outside') }, { value: '2', label: T(l, 'Voorzetwand binnen', 'Inside (lining)') }] },
    { id: 'm2', label: T(l, 'Te isoleren gevel', 'Facade to insulate'), def: V.gevel_m2, unit: 'm²', max: 1000 },
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: P.mc.gevel.hoek[0], unit: '€', max: 200000 },
    { id: 'tweede', label: T(l, `Nog een maatregel binnen ${maanden} maanden?`, `Another measure within ${maanden} months?`), def: 0, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const x = isdeIsolatie('gevel', v.m2, { dubbel: v.tweede === 1 });
    const binnen = v.methode === 2;
    // Besparing per m² : hoekwoning van Milieu Centraal (buiten 530 m³ op 88 m², voorzetwand Rd 3,5 260 m³ op 35 m²).
    const perM2 = binnen ? P.mc.voorzetwand_hoek[2] / P.mc.voorzetwand_m2 : P.mc.gevel.hoek[2] / P.mc.gevel_m2.hoek;
    const m3 = perM2 * v.m2;
    const n = netto(v.prijs, x.bedrag);
    const dubbel = isdeIsolatie('gevel', v.m2, { dubbel: true }).bedrag;
    return {
      head: [T(l, 'U betaalt netto, na ISDE', 'You pay net, after the ISDE grant'), eur(n, l)],
      rows: [
        [T(l, 'U betaalt de aannemer', 'You pay the contractor'), eur(v.prijs, l)],
        [T(l, 'Daarna terug van de overheid (ISDE)', 'Then back from the government (ISDE)'), eur(x.bedrag, l)],
        [T(l, 'Terugverdientijd', 'Payback'), jaren(terugverdientijd(n, m3 * V.gasprijs), l)],
      ],
      details: [
        [T(l, 'Gasbesparing per jaar', 'Gas saving per year'), `${num(m3, l)} m³ · ${eur(m3 * V.gasprijs, l)}`],
        ...(v.tweede === 1 ? [] : [[T(l, `ISDE met nog een maatregel binnen ${maanden} maanden`, `ISDE with another measure within ${maanden} months`), eur(dubbel, l)] as [string, string]]),
      ],
      alert: x.teKlein ? T(l, `Minder dan ${num(P.isde.isolatie.gevel.min, l)} m²: geen ISDE.`, `Under ${num(P.isde.isolatie.gevel.min, l)} m²: no ISDE.`) : binnen ? T(l, 'Binnenmuren en scheidingswanden tellen niet als gevel.', 'Interior and party walls do not count as facade.') : undefined,
      note: T(l, `Eis: isolatiewaarde (Rd) minstens ${num(P.isde.isolatie.gevel.rd, l, 1)}. Besparing per m² afgeleid uit de hoekwoning van Milieu Centraal.`, `Requirement: insulation value (Rd) of at least ${num(P.isde.isolatie.gevel.rd, l, 1)}. Saving per m² derived from Milieu Centraal’s end-of-terrace example.`),
    };
  },
});
