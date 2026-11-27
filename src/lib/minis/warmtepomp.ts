/** Site : `glas` est un choix en boutons sans valeur d'avance (1 = ja, 2 = nee), sinon les lignes « Nog te doen » de l'exemple
 * s'affichaient sous un en-tête qui attendait une saisie.
 * Is de woning klaar voor een volledig elektrische warmtepomp ? Bouwjaartabel en isolatieniveaus van Milieu Centraal. */
import { warmtepompKlaar, P } from '../engine';
import { T, eur, V, jaNee, mcDatum, pad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const NAAM: Record<string, [string, string]> = { glas: ['HR++-glas overal', 'HR++ glazing throughout'], dak: ['dakisolatie', 'roof insulation'], spouw: ['spouwmuurisolatie', 'cavity wall insulation'], vloer: ['vloerisolatie', 'floor insulation'] };
export default (l: L): MiniSpec => ({
  title: T(l, 'Volledig elektrisch, of eerst hybride?', 'All-electric, or hybrid first?'),
  cta: T(l, 'Wat een warmtepomp netto kost', 'What a heat pump costs net'),
  exemple: () => P.exemple.description[l],
  inputs: [
    { id: 'bouwjaar', label: T(l, 'Bouwjaar van de woning', 'Year the house was built'), def: V.bouwjaar, max: 2026 },
    { id: 'glas', label: T(l, 'Overal HR++-, triple- of vacuümglas?', 'HR++, triple or vacuum glazing everywhere?'), def: 0, choisir: T(l, 'Beantwoord de vraag over het glas', 'Answer the glazing question'), options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '2', label: T(l, 'Nee', 'No') }] },
    { id: 'dak', label: T(l, 'Dak geïsoleerd (13 cm of meer)?', 'Roof insulated (13 cm or more)?'), def: 0, options: jaNee(l), avance: true, decisif: true },
    { id: 'spouw', label: T(l, 'Spouwmuur geïsoleerd?', 'Cavity wall insulated?'), def: 1, options: jaNee(l), avance: true, decisif: true },
    { id: 'vloer', label: T(l, 'Vloer geïsoleerd (13 cm of meer)?', 'Floor insulated (13 cm or more)?'), def: 0, options: jaNee(l), avance: true, decisif: true },
    { id: 'lt', label: T(l, 'Vloerverwarming of lagetemperatuurradiatoren?', 'Underfloor heating or low-temperature radiators?'), def: 0, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const x = warmtepompKlaar(v.bouwjaar, v.glas === 1, v.dak === 1, v.spouw === 1, v.vloer === 1);
    const mist = x.ontbreekt.map((k) => NAAM[k][l === 'en' ? 1 : 0]).join(', ');
    return {
      verdict: true,
      reponse: x.klaar ? T(l, 'Klaar voor volledig elektrisch', 'Ready for all-electric') : T(l, 'Eerst isoleren, of hybride', 'Insulate first, or go hybrid'),
      head: [T(l, 'Nog te doen', 'Still to do'), mist || T(l, 'niets voor de isolatie', 'nothing for insulation')],
      ensuite: x.klaar
        ? { texte: T(l, 'Vraag offertes voor een volledig elektrische warmtepomp en reken de ISDE na.', 'Get quotes for an all-electric heat pump and check the ISDE grant.'), lien: [T(l, 'Kosten en ISDE', 'Cost and ISDE'), pad('warmtepomp-kosten', l)] }
        : { texte: T(l, 'Begin met de isolatie die nog ontbreekt, of kies eerst een hybride warmtepomp.', 'Start with the insulation still missing, or choose a hybrid heat pump first.'), lien: [T(l, 'Wat een hybride bespaart', 'What a hybrid saves'), pad('hybride-warmtepomp', l)] },
      rows: [
        [T(l, 'Radiatoren', 'Radiators'), v.lt === 1 ? T(l, 'geschikt', 'suitable') : T(l, `rond ${eur(P.mc.volledig.radiatoren, l)} extra voor lagetemperatuurradiatoren`, `about ${eur(P.mc.volledig.radiatoren, l)} extra for low-temperature radiators`)],
      ],
      note: T(l, `Bouwjaartabel en bedrag: Milieu Centraal, ${mcDatum('mc_volledig', l)}.`, `Build-year table and amount: Milieu Centraal, ${mcDatum('mc_volledig', l)}.`),
    };
  },
});
