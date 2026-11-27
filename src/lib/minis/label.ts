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
    const rvo: [string, string] = [T(l, 'Energielabel bij RVO', 'Energy label at RVO'), P.sources.rvo_label.url];
    return {
      verdict: true,
      reponse: x.plicht ? (nogGeldig ? T(l, 'Ja, uw label is nog geldig', 'Yes, your label is still valid') : T(l, 'Ja, vraag een nieuw label aan', 'Yes, request a new label')) : T(l, 'Nee, niet nu', 'No, not now'),
      // « Nee, niet nu » zonder ton : een rode « Nee » zou alarmeren terwijl er niets te doen is.
      ton: x.plicht ? (nogGeldig ? 'favorable' : 'attention') : undefined,
      head: [T(l, 'Geldig tot', 'Valid until'), x.geldigTot ? `${x.geldigTot}${nogGeldig ? '' : T(l, ' (verlopen)', ' (expired)')}` : T(l, 'geen label', 'no label')],
      ensuite: !x.plicht ? { texte: T(l, 'U hoeft nu niets te doen; bij verkoop, verhuur of een grote renovatie wel.', 'Nothing to do now; you will need one on sale, letting or a major renovation.') }
        : nogGeldig ? { texte: T(l, 'U hoeft nu geen nieuw label aan te vragen.', 'You do not need to request a new label now.'), lien: rvo }
        : { texte: T(l, 'Vraag een energieadviseur om een nieuw label: hij neemt de woning op en bepaalt de prijs.', 'Ask an energy adviser for a new label: they inspect the house and set the price.'), lien: rvo },
      rows: x.sinds ? [[T(l, 'Plicht geldt sinds', 'Duty applies since'), displayDate(x.sinds, l === 'en' ? 'en-GB' : 'nl-NL')]] : [],
      note: T(l, `Een label is ${P.energielabel.geldig_jaren} jaar geldig, van A++++ tot G, en staat in EP-online, de website waar u uw label opzoekt met postcode en huisnummer.`, `A label is valid for ${P.energielabel.geldig_jaren} years, from A++++ to G, and is recorded in EP-online, the website where you look up your label by postcode and house number.`),
    };
  },
});
