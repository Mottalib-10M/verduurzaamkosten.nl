import { route, type Locale } from './routes';
import { pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  nl: { home: 'Netto prijs na ISDE', method: 'Methode en bronnen', about: 'Over ons', widget: 'Rekenhulp insluiten', contact: 'Contact', editorial: 'Redactiebeleid', privacy: 'Privacy', terms: 'Colofon', cookies: 'Cookies' },
  en: { home: 'Net price after ISDE', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
// Menu per situatie (trame 2026-11-25, §17.9) : ≤ 7 entrées, ≤ 7 liens par rubrique, une ligne `sub`. Libellés courts (en-tête à 1 024 px).
const SITUATIES: Array<{ nl: [string, string]; en: [string, string]; ids: string[] }> = [
  { nl: ['Warmtepomp', 'Klaar, kosten, hybride, boiler'], en: ['Heat pump', 'Ready, cost, hybrid, water heater'], ids: ['warmtepomp', 'warmtepomp-kosten', 'hybride-warmtepomp', 'warmtepompboiler'] },
  { nl: ['Isoleren', 'Spouw, gevel, vloer, dak, glas'], en: ['Insulation', 'Cavity, facade, floor, roof, glazing'], ids: ['isolatie', 'spouwmuurisolatie', 'gevelisolatie', 'vloerisolatie', 'kruipruimte-isoleren', 'dakisolatie', 'kozijnen-vervangen'] },
  { nl: ['Verbouwen', 'Dakkapel, laadpaal, label'], en: ['Building work', 'Dormer, charger, label'], ids: ['dakkapel', 'dakkapel-kosten', 'laadpaal-thuis', 'laadpaal-installeren', 'energielabel-aanvragen'] },
];
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIES.map((c) => ({ label: c[lang][0], sub: c[lang][1], links: c.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) }));
export const navDirect = (lang: Locale): NavLink[] => [link('isde-subsidie', lang)].filter((l) => pageById('isde-subsidie'));
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'nl' ? 'De website' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
/** Eén land : geen keuze van land of provincie. */
export const navChoix = undefined;
