/** ISDE voor een combinatie : twee isolatiemaatregelen, eventueel met een warmtepomp. Verdubbeling, biobased bonus niet verdubbeld. */
import { isdeIsolatie, MAATREGELEN, P } from '../engine';
import { T, eur, V, jaNee, maanden, aanvragen, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const namen = (l: L) => [T(l, 'Geen', 'None'), T(l, 'Spouwmuur', 'Cavity wall'), T(l, 'Gevel', 'Facade'), T(l, 'Dak', 'Roof'), T(l, 'Zoldervloer', 'Attic floor'), T(l, 'Vloer', 'Floor'), T(l, 'Bodem', 'Crawl-space ground')];
export default (l: L): MiniSpec => ({
  title: T(l, 'Hoeveel ISDE voor uw combinatie?', 'How much ISDE for your combination?'),
  cta: T(l, 'Netto prijs van één maatregel', 'Net price of one upgrade'),
  exemple: () => T(l, `${P.exemple.description.nl}: ${V.spouw_m2} m² spouwmuur en ${V.vloer_m2} m² vloer`, `${P.exemple.description.en}: ${V.spouw_m2} m² of cavity wall and ${V.vloer_m2} m² of floor`),
  ensuite: { ...aanvragen(l), texte: T(l, `Vraag de ISDE zelf aan bij RVO na elke maatregel, binnen ${maanden} maanden na de uitvoering, met de factuur en het betalingsbewijs.`, `Apply for the ISDE grant yourself at RVO after each measure, within ${maanden} months of the work, with the invoice and proof of payment.`) },
  inputs: [
    { id: 'm1', label: T(l, 'Eerste maatregel', 'First measure'), def: 1, options: namen(l).map((label, i) => ({ value: String(i), label })).slice(1) },
    { id: 'a1', label: T(l, 'Oppervlakte eerste maatregel', 'Area of the first measure'), def: V.spouw_m2, unit: 'm²', max: 1000 },
    { id: 'm2', label: T(l, 'Tweede maatregel', 'Second measure'), def: 5, options: namen(l).map((label, i) => ({ value: String(i), label })) },
    { id: 'a2', label: T(l, 'Oppervlakte tweede maatregel', 'Area of the second measure'), def: V.vloer_m2, unit: 'm²', max: 1000, showIf: (v) => v.m2 > 0 },
    { id: 'wp', label: T(l, `Warmtepomp binnen ${maanden} maanden?`, `Heat pump within ${maanden} months?`), def: 0, options: jaNee(l), avance: true },
    { id: 'bio', label: T(l, 'Biobased isolatiemateriaal?', 'Bio-based insulation material?'), def: 0, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const k1 = MAATREGELEN[v.m1 - 1] ?? 'spouw', k2 = v.m2 > 0 ? MAATREGELEN[v.m2 - 1] : undefined;
    const dubbel = !!k2 || v.wp === 1;
    const zelfde = k2 === k1;
    const x1 = isdeIsolatie(k1, v.a1, { dubbel, biobased: v.bio === 1 });
    const x2 = k2 && !zelfde ? isdeIsolatie(k2, v.a2, { dubbel, biobased: v.bio === 1 }) : undefined;
    const paar = (a?: string, b?: string) => (a === 'vloer' && b === 'bodem') || (a === 'bodem' && b === 'vloer') || (a === 'dak' && b === 'zolder') || (a === 'zolder' && b === 'dak');
    return {
      head: [T(l, 'ISDE samen', 'ISDE combined'), eur(x1.bedrag + (x2?.bedrag ?? 0), l)],
      rows: [
        [namen(l)[v.m1], eur(x1.bedrag, l)],
        ...(x2 ? [[namen(l)[v.m2], eur(x2.bedrag, l)] as [string, string]] : []),
        [T(l, 'Basisbedrag verdubbeld', 'Base amount doubled'), dubbel ? T(l, 'ja', 'yes') : T(l, 'nee', 'no')],
      ],
      alert: zelfde ? T(l, 'Per soort isolatie krijgt u maar één keer ISDE.', 'You get ISDE only once per type of insulation.')
        : paar(k1, k2) ? T(l, 'Boven elkaar in dezelfde ruimte telt maar één van de twee.', 'Stacked in the same space, only one of the two counts.')
        : x1.teKlein || x2?.teKlein ? T(l, 'Onder het minimum aantal m²: geen ISDE voor die maatregel.', 'Below the minimum area: no ISDE for that measure.') : undefined,
      note: T(l, `Bedragen voor uitvoering in 2025 of later; de biobased bonus wordt niet verdubbeld. Ventilatie bij isolatie: eenmalig ${eur(P.isde.ventilatie, l)}.`, `Amounts for work done in 2025 or later; the bio-based bonus is not doubled. Ventilation with insulation: a one-off ${eur(P.isde.ventilatie, l)}.`),
    };
  },
});
