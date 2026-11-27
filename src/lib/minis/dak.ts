/** Dak of zoldervloer : ISDE van elk, netto, niet beide in dezelfde ruimte. */
import { isdeIsolatie, netto, P } from '../engine';
import { T, eur, num, V, mcDatum, aanvragen, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Dak of zoldervloer isoleren?', 'Insulate the roof or the attic floor?'),
  cta: T(l, 'Welke isolatie eerst?', 'Which insulation first?'),
  exemple: () => T(l, `${P.exemple.description.nl}; schuin dak van ${V.dak_m2} m², zoldervloer van ${V.zolder_m2} m², dakprijs van Milieu Centraal (${mcDatum('mc_dak', l)})`, `${P.exemple.description.en}; ${V.dak_m2} m² pitched roof, ${V.zolder_m2} m² attic floor, roof price from Milieu Centraal (${mcDatum('mc_dak', l)})`),
  inputs: [
    { id: 'zolder', label: T(l, 'Hoe gebruikt u de zolder?', 'How do you use the attic?'), def: 0, choisir: T(l, 'Kies het gebruik', 'Choose the use'), options: [{ value: '1', label: T(l, 'Verwarmd, om te wonen', 'Heated, lived in') }, { value: '2', label: T(l, 'Koud, voor opslag', 'Cold, for storage') }] },
    { id: 'dakm2', label: T(l, 'Dakoppervlak', 'Roof area'), def: V.dak_m2, unit: 'm²', max: 1000 },
    { id: 'zolderm2', label: T(l, 'Zoldervloer', 'Attic floor'), def: V.zolder_m2, unit: 'm²', max: 1000 },
    { id: 'prijs', label: T(l, 'Prijs dakisolatie in uw offerte', 'Roof insulation price in your quote'), def: P.mc.dak.hoek[0], unit: '€', max: 100000, avance: true },
  ],
  run: (v) => {
    const d = isdeIsolatie('dak', v.dakm2), z = isdeIsolatie('zolder', v.zolderm2);
    const wonen = v.zolder === 1;
    return {
      reponse: wonen ? T(l, 'Isoleer het dak', 'Insulate the roof') : T(l, 'Zoldervloer volstaat', 'The attic floor will do'),
      head: wonen ? [T(l, 'U betaalt netto voor het dak, na ISDE', 'You pay net for the roof, after ISDE'), eur(netto(v.prijs, d.bedrag), l)] : [T(l, 'ISDE zoldervloer', 'ISDE attic floor'), eur(z.bedrag, l)],
      ensuite: { ...aanvragen(l), texte: `${wonen ? T(l, 'Vraag offertes voor dakisolatie.', 'Get quotes for roof insulation.') : T(l, 'Vraag offertes voor zoldervloerisolatie.', 'Get quotes for attic floor insulation.')} ${aanvragen(l).texte}` },
      details: [
        [T(l, `ISDE dak (${num(P.isde.isolatie.dak.per_m2, l, 2)} €/m²)`, `ISDE roof (€${num(P.isde.isolatie.dak.per_m2, l, 2)}/m²)`), eur(d.bedrag, l)],
        [T(l, `ISDE zoldervloer (${num(P.isde.isolatie.zolder.per_m2, l, 2)} €/m²)`, `ISDE attic floor (€${num(P.isde.isolatie.zolder.per_m2, l, 2)}/m²)`), eur(z.bedrag, l)],
      ],
      rows: wonen ? [[T(l, 'U betaalt de aannemer', 'You pay the contractor'), eur(v.prijs, l)], [T(l, 'Daarna terug van de overheid (ISDE)', 'Then back from the government (ISDE)'), eur(d.bedrag, l)]] : [],
      alert: T(l, 'Dak en zoldervloer in één ruimte: ISDE voor één van de twee.', 'Roof and attic floor in the same space: ISDE for only one.'),
      note: T(l, `Eis voor beide: isolatiewaarde (Rd) minstens ${num(P.isde.isolatie.dak.rd, l, 1)}. Dakkapel of opbouw: geen ISDE voor de extra oppervlakte.`, `Requirement for both: insulation value (Rd) of at least ${num(P.isde.isolatie.dak.rd, l, 1)}. Dormer or extension: no ISDE for the added area.`),
    };
  },
});
