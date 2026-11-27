import type { Locale } from './routes';
const nl = {
  updatedOn: 'Bijgewerkt op', editorialPolicy: 'Redactiebeleid', contactLabel: 'Contact', reviewedBy: 'Gecontroleerd door',
  skipToContent: 'Naar de inhoud', mainNav: 'Hoofdmenu', breadcrumbLabel: 'Kruimelpad', breadcrumbHome: 'Home', menuOpen: 'Menu openen',
  faqTitle: 'Veelgestelde vragen', relatedCalculators: 'Verwante rekenhulpen', sourcesTitle: 'Bronnen', writtenBy: 'Geschreven door',
  asOf: 'Bedragen voor', lastUpdated: 'bedragen gecontroleerd op', footerValidated: 'Bronnen: RVO (ISDE en Meldcodelijst), Belastingdienst, IPLO, Milieu Centraal; op elke pagina met datum vermeld', footerBrowser: 'Geen account · geen e-mail of telefoonnummer · geen offerteformulier · gratis',
  footerDisclaimer: 'Onafhankelijke website van Radif Partners. Geen installateur, geen overheid, geen RVO: we verkopen niets, vragen geen offertes voor u aan en krijgen geen provisie. De ISDE-bedragen voor 2027 komen uit de regeling in de Staatscourant van 27 november 2026; alleen de beschikking van RVO is bindend. De uitkomsten zijn schattingen, geen advies.', footerPopular: '', notFound: 'Deze pagina bestaat niet.',
  readMore: 'Lees verder',
};
const en: typeof nl = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: RVO (ISDE and heat pump list), Dutch Tax Administration, IPLO, Milieu Centraal; each cited with its date on every page', footerBrowser: 'No account · no email or phone number · no quote form · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not an installer, not a government body, not RVO: we sell nothing, request no quotes for you and take no commission. The ISDE amounts for 2027 come from the rules in the Government Gazette of 27 November 2026; only RVO’s decision is binding. Results are estimates only and do not replace advice from RVO or an energy adviser.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : nl; }
