/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://verduurzaamkosten.nl";
export const SITE_NAMES: Record<string, string> = {"nl": "Verduurzaamkosten", "en": "Verduurzaamkosten"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "kosten";
export const LANG_TAGS: Record<string, string> = {"nl": "nl-NL", "en": "en-NL"};
export const OG_LOCALES: Record<string, string> = {"nl": "nl_NL", "en": "en_GB"};
export const LOCALE_TAG = 'nl-NL';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
export const LAST_UPDATED = '2026-11-26';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"nl": "Onafhankelijke uitgever van rekenhulpen voor verduurzamen in Nederland: netto prijs van warmtepomp, isolatie, glas, dakkapel en laadpaal na ISDE, in 2026 en 2027", "en": "Independent publisher of calculators for making Dutch homes more sustainable: net price of heat pumps, insulation, glazing, dormers and home chargers after the ISDE grant, in 2026 and 2027"};
export const AUTHOR_DESC: Record<string, string> = {"nl": "Radif Partners leest voor elke rekenhulp de regel zelf: de ISDE-bedragen en de Meldcodelijst bij RVO, het btw-tarief voor isoleren bij de Belastingdienst, de regels voor een vergunningvrije dakkapel in het Besluit bouwwerken leefomgeving en de plicht tot een energielabel bij RVO en de Rijksoverheid, met datum. Daaruit rekent uw browser wat uw offerte netto kost, nu en na 1 januari 2027. We verkopen geen installatie, vragen geen offerte voor u aan en geven geen gegevens door.", "en": "Radif Partners reads the rule behind every calculator itself: the ISDE amounts and heat-pump list at RVO, the VAT rate for insulation at the Tax Administration, the rules for a permit-free dormer in the Buildings Decree and the energy-label duty at RVO and the central government, with the date. From those your browser works out what your quote costs net, now and after 1 January 2027. We sell no installation, request no quotes for you and pass on no data."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"nl": ["ISDE-subsidie 2026 en 2027 voor warmtepomp, isolatie en glas", "Overgangsregeling ISDE bij aankoop vóór 31 december 2026", "Netto kosten van spouwmuur-, gevel-, dak- en vloerisolatie", "Hybride warmtepomp en warmtepompboiler: besparing en terugverdientijd", "Vergunningvrije dakkapel volgens artikel 2.29 Bbl", "Energielabel aanvragen en geldigheid", "Laadpaal thuis: vermogen en installatie"], "en": ["Dutch ISDE grant 2026 and 2027 for heat pumps, insulation and glazing", "ISDE transitional rule for purchases before 31 December 2026", "Net cost of cavity-wall, facade, roof and floor insulation in the Netherlands", "Hybrid heat pumps and heat-pump water heaters: savings and payback", "Permit-free dormers under article 2.29 of the Dutch Buildings Decree", "Dutch energy labels for homes: when required and how long valid", "Home EV chargers in the Netherlands: power and installation"]};
export const CONTACT_EMAIL = "contact@verduurzaamkosten.nl";
export const THEME_COLOR = '#AE4A00';
export const LOGO_SYMBOL = 'VK';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-P8DXT26QPF';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkp0dstv2i';
export const INDEXNOW_KEY = 'f5667f2b8007ee3754eef933131f0967';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankrijk / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "Btw-nummer",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
