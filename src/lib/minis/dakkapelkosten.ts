/** Dakkapel : totaal met leges, btw in de offerte, geen ISDE op de nieuwe oppervlakte. Prijs en leges van de lezer. */
import { btwIn, P } from '../engine';
import { T, eur, pct, jaNee, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Uw dakkapel, alles bij elkaar', 'Your dormer, all costs together'),
  cta: T(l, 'Heeft u een vergunning nodig?', 'Do you need a permit?'),
  exemple: () => T(l, `${P.exemple.description.nl}; prijs en leges vult u zelf in`, `${P.exemple.description.en}; you enter the price and fees`),
  ensuite: { texte: T(l, 'Vraag de leges op bij uw gemeente (legesverordening of leges-rekenhulp) voordat u de offerte tekent.', 'Ask your council for the permit fee (fee bylaw or fee calculator) before you sign the quote.') },
  inputs: [
    { id: 'prijs', label: T(l, 'Prijs in uw offerte, inclusief btw', 'Price in your quote, including VAT'), def: 0, unit: '€', max: 200000 },
    { id: 'vergunning', label: T(l, 'Vergunning nodig?', 'Permit needed?'), def: 0, options: jaNee(l) },
    { id: 'leges', label: T(l, 'Leges van uw gemeente', 'Your council’s permit fee'), def: 0, unit: '€', max: 50000, help: T(l, 'In de legesverordening of de leges-rekenhulp van de gemeente', 'In the council’s fee bylaw or fee calculator'), showIf: (v) => v.vergunning === 1 },
    { id: 'extra', label: T(l, 'Andere posten (constructeur, steiger)', 'Other items (engineer, scaffolding)'), def: 0, unit: '€', max: 100000, avance: true },
  ],
  run: (v) => {
    if (!(v.prijs > 0)) return { vide: true, head: [T(l, 'Nog de prijs nodig', 'The price is still needed'), T(l, 'Vul de prijs uit uw offerte in: er is geen officiële prijslijst voor dakkapellen.', 'Enter the price in your quote: there is no official price list for dormers.')], rows: [] };
    const leges = v.vergunning === 1 ? v.leges : 0;
    return {
      head: [T(l, 'Totaal', 'Total'), eur(v.prijs + leges + v.extra, l)],
      rows: [
        [T(l, `Waarvan btw in de offerte (${pct(P.btw.algemeen, l)})`, `Of which VAT in the quote (${pct(P.btw.algemeen, l)})`), eur(btwIn(v.prijs, P.btw.algemeen), l)],
        [T(l, 'Leges', 'Permit fee'), eur(leges, l)],
        [T(l, 'ISDE voor de dakkapel', 'ISDE for the dormer'), eur(0, l)],
      ],
      note: T(l, 'Een nieuwe dakkapel telt als uitbreiding: geen ISDE voor die oppervlakte. Btw: algemeen tarief, tenzij uw aannemer isolatiewerk apart rekent.', 'A new dormer counts as an extension: no ISDE for that area. VAT: standard rate, unless your contractor bills insulation work separately.'),
    };
  },
});
