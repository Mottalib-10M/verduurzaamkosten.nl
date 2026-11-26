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
/** Mention 2027 voorlopig, toujours avec la date de la page RVO. */
export const voorlopig = (l: L) => T(l, `voorlopig, want het is nog een voornemen van RVO; pagina gecontroleerd op ${displayDate(P.sources.isde_2027.published, 'nl-NL')}`, `provisional, as it is still RVO’s plan; page checked on ${displayDate(P.sources.isde_2027.published, 'en-GB')}`);
/** Voorbeeldprijs van Milieu Centraal, met datum van de pagina. */
export const mcDatum = (k: keyof typeof P.sources, l: L) => displayDate((P.sources[k] as { published?: string }).published ?? P.retrieved_at, l === 'en' ? 'en-GB' : 'nl-NL');
export const V = P.exemple.valeurs;
/** « 31 december 2026 » : date limite d'achat de la transition, lue dans les paramètres. */
export const uiterlijk = (l: L) => displayDate(P.isde.aankoop_uiterlijk, l === 'en' ? 'en-GB' : 'nl-NL');
export const maanden = P.isde.aanvraag_maanden;
