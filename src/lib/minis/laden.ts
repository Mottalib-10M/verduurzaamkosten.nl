/** Laadpaal thuis : vermogen volgens aansluiting en boordlader, laadtijd voor de kilometers van een dag (Milieu Centraal). */
import { laden, kwhPer100MC, P } from '../engine';
import { T, num, V, mcDatum, pad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Welke laadpaal past bij uw aansluiting?', 'Which charger suits your connection?'),
  cta: T(l, 'Wat kost de installatie?', 'What does installation cost?'),
  exemple: () => T(l, `${P.exemple.description.nl}; ${V.km} km per dag, boordlader van ${num(P.mc.laadpaal.kw_3x25, l)} kW`, `${P.exemple.description.en}; ${V.km} km a day, ${num(P.mc.laadpaal.kw_3x25, l)} kW on-board charger`),
  ensuite: { texte: T(l, 'Laat de laadpaal op een eigen groep plaatsen door een erkende installateur; reken de kosten na.', 'Have the charger fitted on its own circuit by an approved installer; check the cost.'), lien: [T(l, 'Kosten van de installatie', 'Installation cost'), pad('laadpaal-installeren', l)] },
  inputs: [
    { id: 'aansluiting', label: T(l, 'Uw aansluiting in de meterkast', 'Your connection in the meter cupboard'), def: 0, choisir: T(l, 'Kies uw aansluiting', 'Choose your connection'), options: [{ value: '1', label: T(l, '1 fase (meestal 1x25A)', 'Single phase (usually 1x25A)') }, { value: '2', label: T(l, '3 fasen (3x25A)', 'Three phase (3x25A)') }] },
    { id: 'km', label: T(l, 'Kilometers per dag', 'Kilometres a day'), def: V.km, unit: 'km', max: 1000 },
    { id: 'boord', label: T(l, 'Vermogen van de boordlader', 'On-board charger power'), def: P.mc.laadpaal.kw_3x25, unit: 'kW', max: 50, decimals: 1, avance: true },
    { id: 'verbruik', label: T(l, 'Verbruik van de auto', 'Car’s consumption'), def: Math.round(kwhPer100MC() * 10) / 10, unit: 'kWh/100 km', max: 50, decimals: 1, avance: true },
  ],
  run: (v) => {
    const x = laden(v.aansluiting === 1 ? '1x25' : '3x25', v.boord, v.km, v.verbruik);
    return {
      head: [T(l, 'Laadvermogen', 'Charging power'), `${num(x.kw, l, 1)} kW`],
      rows: [
        [T(l, 'Laadtijd voor één dag rijden', 'Charging time for one day’s driving'), `${num(x.uren, l, 1)} ${T(l, 'uur', 'h')}`],
        [T(l, 'Bereik per uur laden', 'Range per hour of charging'), `${num(x.kmPerUur, l)} km`],
        [T(l, 'Maximum voor uw aansluiting', 'Maximum for your connection'), `${num(x.max, l, 1)} kW`],
      ],
      alert: v.aansluiting === 1 && v.boord > x.max ? T(l, 'Uw auto kan sneller laden dan uw aansluiting toelaat: de netbeheerder kan de aansluiting verzwaren.', 'Your car could charge faster than your connection allows: the grid operator can upgrade the connection.') : undefined,
      note: T(l, `Maxima en verbruik volgens Milieu Centraal (${mcDatum('mc_laden', l)}); de traagste van laadpaal en boordlader bepaalt de snelheid.`, `Limits and consumption per Milieu Centraal (${mcDatum('mc_laden', l)}); the slower of charger and on-board charger sets the speed.`),
    };
  },
});
