/** Welke isolatie verdient zich het snelst terug ? Tabellen van Milieu Centraal per woningtype, gasprijs van de lezer. */
import { rangschik, typeVan, P } from '../engine';
import { T, eur, V, jaren, typeOpts, jaNee, pad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const NAAM: Record<string, [string, string]> = { spouw: ['Spouwmuur', 'Cavity wall'], dak: ['Dak (schuin)', 'Pitched roof'], vloer: ['Vloer', 'Floor'], glas: ['HR++-glas', 'HR++ glazing'], gevel: ['Gevel buitenkant', 'External facade'], triple: ['Triple glas, nieuwe kozijnen', 'Triple glazing, new frames'] };
const PAGINA = { spouw: 'spouwmuurisolatie', dak: 'dakisolatie', vloer: 'vloerisolatie', glas: 'kozijnen-vervangen', gevel: 'gevelisolatie', triple: 'kozijnen-vervangen' } as const;
export default (l: L): MiniSpec => ({
  title: T(l, 'Welke isolatie eerst?', 'Which insulation first?'),
  cta: T(l, 'Netto prijs van uw offerte', 'Net price of your quote'),
  exemple: () => P.exemple.description[l],
  inputs: [
    { id: 'type', label: T(l, 'Soort woning', 'Type of house'), def: V.type, options: typeOpts(l), remember: 'vk-type' },
    { id: 'gasprijs', label: T(l, 'Uw gasprijs per m³', 'Your gas price per m³'), def: V.gasprijs, unit: '€', max: 10, decimals: 2, remember: 'vk-gasprijs' },
    { id: 'spouw', label: T(l, 'Spouwmuur al geïsoleerd?', 'Cavity wall already insulated?'), def: 0, options: jaNee(l), avance: true },
    { id: 'dak', label: T(l, 'Dak al geïsoleerd?', 'Roof already insulated?'), def: 0, options: jaNee(l), avance: true },
    { id: 'vloer', label: T(l, 'Vloer al geïsoleerd?', 'Floor already insulated?'), def: 0, options: jaNee(l), avance: true },
    { id: 'glas', label: T(l, 'Al HR++-glas?', 'HR++ glazing already?'), def: 0, options: jaNee(l), avance: true },
  ],
  run: (v) => {
    const r = rangschik(typeVan(v.type), v.gasprijs, { spouw: v.spouw === 1, dak: v.dak === 1, vloer: v.vloer === 1, glas: v.glas === 1 });
    if (!r.length) return { head: [T(l, 'Eerst', 'First'), T(l, 'Alles al gedaan', 'Everything done')], rows: [], ensuite: { texte: T(l, 'Kijk of uw woning klaar is voor een warmtepomp.', 'Check whether your home is ready for a heat pump.'), lien: [T(l, 'Klaar voor een warmtepomp?', 'Ready for a heat pump?'), pad('warmtepomp', l)] } };
    const eerst = NAAM[r[0].m][l === 'en' ? 1 : 0];
    return {
      head: [T(l, 'Eerst', 'First'), eerst],
      ensuite: { texte: T(l, `Vraag offertes voor ${eerst.toLowerCase()} en reken de netto prijs na.`, `Get quotes for ${eerst.toLowerCase()} and work out the net price.`), lien: [eerst, pad(PAGINA[r[0].m as keyof typeof PAGINA], l)] },
      rows: r.slice(0, 4).map((x) => [NAAM[x.m][l === 'en' ? 1 : 0], `${eur(x.netto, l)} · ${jaren(x.jaren, l)}`] as [string, string]),
      note: T(l, 'Netto prijs en gasbesparing: gemiddelden van Milieu Centraal voor uw woningtype; terugverdientijd bij uw gasprijs.', 'Net price and gas saving: Milieu Centraal averages for your type of house; payback at your gas price.'),
    };
  },
});
