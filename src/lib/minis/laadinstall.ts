/** Laadpaal installeren : totaal met verzwaring, btw in de offerte, vergeleken met de bandbreedte van Milieu Centraal. */
import { btwIn, P } from '../engine';
import { T, eur, pct, mcDatum, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat kost uw laadpaal geplaatst?', 'What does your charger cost installed?'),
  cta: T(l, 'Welke laadpaal past?', 'Which charger suits you?'),
  exemple: () => T(l, `${P.exemple.description.nl}; bovenkant van de bandbreedte van Milieu Centraal (${mcDatum('mc_laden', l)})`, `${P.exemple.description.en}; top of Milieu Centraal’s range (${mcDatum('mc_laden', l)})`),
  inputs: [
    { id: 'prijs', label: T(l, 'Laadpaal en installatie, inclusief btw', 'Charger and installation, including VAT'), def: P.mc.laadpaal.max, unit: '€', max: 50000 },
    { id: 'verzwaring', label: T(l, 'Verzwaring door de netbeheerder', 'Connection upgrade by the grid operator'), def: 0, unit: '€', max: 50000, help: T(l, 'Bedrag uit de offerte van uw netbeheerder; 0 als het niet nodig is', 'Amount in your grid operator’s quote; 0 if not needed') },
    { id: 'extra', label: T(l, 'Graafwerk of extra kabel', 'Digging or extra cable'), def: 0, unit: '€', max: 50000, avance: true },
  ],
  run: (v) => {
    const mc = P.mc.laadpaal;
    const plek = v.prijs < mc.min ? T(l, 'onder de bandbreedte', 'below the range') : v.prijs > mc.max ? T(l, 'boven de bandbreedte', 'above the range') : T(l, 'binnen de bandbreedte', 'within the range');
    return {
      head: [T(l, 'Totaal', 'Total'), eur(v.prijs + v.verzwaring + v.extra, l)],
      rows: [
        [T(l, `Waarvan btw in de offerte (${pct(P.btw.algemeen, l)})`, `Of which VAT in the quote (${pct(P.btw.algemeen, l)})`), eur(btwIn(v.prijs, P.btw.algemeen), l)],
        [T(l, `Milieu Centraal: ${eur(mc.min, l)} tot ${eur(mc.max, l)}`, `Milieu Centraal: ${eur(mc.min, l)} to ${eur(mc.max, l)}`), plek],
        [T(l, 'ISDE', 'ISDE'), T(l, 'geen: een laadpaal valt er niet onder', 'none: chargers are not covered')],
      ],
      note: T(l, 'Een laadpaal komt op een eigen groep met een eigen zekering in de meterkast, geplaatst door een erkende installateur.', 'A charger goes on its own circuit with its own fuse, fitted by an approved installer.'),
    };
  },
});
