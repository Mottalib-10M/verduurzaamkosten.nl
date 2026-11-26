/** Energielabel : verplicht in uw situatie, sinds wanneer, en tot wanneer uw label geldig is (RVO). */
import { energielabel, P, type Situatie } from '../engine';
import { T, jaNee, type L } from './_kit';
import { displayDate } from '../format';
import type { MiniSpec } from '../mini-types';
const SIT: Situatie[] = ['verkoop', 'verhuur', 'verlenging', 'renovatie', 'geen'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Heeft u een energielabel nodig?', 'Do you need an energy label?'),
  cta: T(l, 'Wat kost verduurzamen netto?', 'What do upgrades cost net?'),
  exemple: () => T(l, `${P.exemple.description.nl}; label uit 2018, geen monument`, `${P.exemple.description.en}; label issued in 2018, not a listed building`),
  inputs: [
    { id: 'sit', label: T(l, 'Wat gaat u doen?', 'What are you doing?'), def: 0, choisir: T(l, 'Kies uw situatie', 'Choose your situation'), options: [T(l, 'Verkopen', 'Selling'), T(l, 'Nieuw verhuren', 'Letting to a new tenant'), T(l, 'Huurcontract verlengen', 'Renewing a lease'), T(l, 'Grote renovatie (25 % of meer)', 'Major renovation (25% or more)'), T(l, 'Niets hiervan', 'None of these')].map((label, i) => ({ value: String(i + 1), label })) },
    { id: 'jaar', label: T(l, 'Jaar van uw huidige energielabel (0 als u er geen heeft)', 'Year of your current energy label (0 if you have none)'), def: P.exemple.valeurs.labeljaar, max: 2026 },
    { id: 'monument', label: T(l, 'Monument?', 'Listed building?'), def: 0, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const s = SIT[v.sit - 1] ?? 'geen';
    const x = energielabel(s, v.jaar, v.monument === 1);
    const nogGeldig = x.geldigTot > Number(P.retrieved_at.slice(0, 4));
    return {
      verdict: true,
      head: [T(l, 'Energielabel verplicht?', 'Energy label required?'), x.plicht ? (nogGeldig ? T(l, 'Ja, uw label is nog geldig', 'Yes, your label is still valid') : T(l, 'Ja, vraag een nieuw label aan', 'Yes, request a new label')) : T(l, 'Nee, niet nu', 'No, not now')],
      rows: [
        [T(l, 'Geldig tot', 'Valid until'), x.geldigTot ? String(x.geldigTot) : T(l, 'geen label', 'no label')],
        ...(x.sinds ? [[T(l, 'Plicht geldt sinds', 'Duty applies since'), displayDate(x.sinds, l === 'en' ? 'en-GB' : 'nl-NL')] as [string, string]] : []),
      ],
      note: T(l, `Een label is ${P.energielabel.geldig_jaren} jaar geldig, van A++++ tot G, en staat in EP-online.`, `A label is valid for ${P.energielabel.geldig_jaren} years, from A++++ to G, and is recorded in EP-online.`),
    };
  },
});
