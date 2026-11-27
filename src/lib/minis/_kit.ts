/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import { P } from '../engine/params';
export type L = 'nl' | 'en';
export const T = <A>(l: L, nl: A, en: A) => (l === 'en' ? en : nl);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const jaNee = (l: L) => [{ value: '0', label: T(l, 'Nee', 'No') }, { value: '1', label: T(l, 'Ja', 'Yes') }];
export const typeOpts = (l: L) => [T(l, 'Tussenwoning', 'Terraced house'), T(l, 'Hoekwoning', 'End-of-terrace'), T(l, '2-onder-1-kap', 'Semi-detached'), T(l, 'Vrijstaand', 'Detached')].map((label, i) => ({ value: String(i), label }));
export const jaarOpts = (l: L) => [{ value: '2026', label: T(l, 'In 2026', 'In 2026') }, { value: '2027', label: T(l, 'In 2027', 'In 2027') }];
/** « 7,4 jaar » ; « niet terug » sans économie. */
export const jaren = (x: number, l: L) => (Number.isFinite(x) ? `${num(x, l, 1)} ${T(l, 'jaar', 'years')}` : T(l, 'niet terugverdiend', 'never paid back'));
/** Bedragen 2027 : vastgesteld (regeling in de Staatscourant), met de datum van publicatie. */
export const regeling27 = (l: L) => T(l, `vastgesteld in de Staatscourant van ${displayDate(P.sources.stcrt_isde_2027.published, 'nl-NL')}`, `set in the Government Gazette (Staatscourant) of ${displayDate(P.sources.stcrt_isde_2027.published, 'en-GB')}`);
/** Voorbeeldprijs van Milieu Centraal, met datum van de pagina. */
export const mcDatum = (k: keyof typeof P.sources, l: L) => displayDate((P.sources[k] as { published?: string }).published ?? P.retrieved_at, l === 'en' ? 'en-GB' : 'nl-NL');
export const V = P.exemple.valeurs;
/** « 31 december 2026 » : date limite d'achat de la transition, lue dans les paramètres. */
export const uiterlijk = (l: L) => displayDate(P.isde.aankoop_uiterlijk, l === 'en' ? 'en-GB' : 'nl-NL');
export const maanden = P.isde.aanvraag_maanden;
/** Pad van een pagina van de site, in de taal van het outil (chemin en dur : pas de routeur côté client). */
const PAD: Record<string, [string, string]> = {
  'warmtepomp-kosten': ['warmtepomp-kosten', 'heat-pump-cost'], 'hybride-warmtepomp': ['hybride-warmtepomp', 'hybrid-heat-pump'],
  spouwmuurisolatie: ['spouwmuurisolatie', 'cavity-wall-insulation'], dakisolatie: ['dakisolatie', 'roof-insulation'], vloerisolatie: ['vloerisolatie', 'floor-insulation'],
  gevelisolatie: ['gevelisolatie', 'facade-insulation'], 'kozijnen-vervangen': ['kozijnen-vervangen', 'window-replacement'], 'dakkapel-kosten': ['dakkapel-kosten', 'dormer-cost'],
  'laadpaal-installeren': ['laadpaal-installeren', 'ev-charger-installation'], isolatie: ['isolatie', 'insulation'], warmtepomp: ['warmtepomp', 'heat-pump'],
};
export const pad = (id: keyof typeof PAD, l: L) => `/${l}/${PAD[id][l === 'en' ? 1 : 0]}/`;
/** Étape suivante des outils ISDE : la subvention se demande soi-même, après les travaux (RVO : 24 mois, facture et preuve de paiement). */
export const aanvragen = (l: L, bron: 'isde_wp' | 'isde_iso' | 'isde_woning' = 'isde_iso') => ({
  texte: T(l, `Na de uitvoering vraagt u de subsidie (ISDE) zelf aan bij RVO (Rijksdienst voor Ondernemend Nederland), binnen ${maanden} maanden, met de factuur en het betalingsbewijs.`, `After the work you apply for the ISDE grant yourself at RVO (the Netherlands Enterprise Agency), within ${maanden} months, with the invoice and proof of payment.`),
  lien: [T(l, 'Aanvragen bij RVO', 'Apply at RVO'), P.sources[bron].url] as [string, string],
});
/** Overgang 2026 → 2027 (regeling Staatscourant 2026, 40906 ; RVO « wat wijzigt er vanaf 2027 ») : wat telt is de aankoop uiterlijk 31.12.2026 ; een getekende offerte is één van de bewijzen (pompe à chaleur ; triple ou vacuüm avec nouveaux châssis). */
export const koopVoor = (l: L) => T(l, `Koopt u uiterlijk ${uiterlijk(l)} en gebeurt het werk in 2027, dan krijgt u het bedrag van 2026. Een getekende offerte uit 2026 telt als bewijs.`, `Buy by ${uiterlijk(l)} and have the work done in 2027, and you get the 2026 amount. A quote signed in 2026 counts as proof.`);
