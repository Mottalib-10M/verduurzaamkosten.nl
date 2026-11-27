/** Blocs communs aux pages (tableaux tirés des paramètres). Préfixe « _ » : pas une page. */
import type { Helpers } from '../lib/guide-types';

export const nl = (H: Helpers) => H.lang === 'nl';
export const mcd = (H: Helpers, k: keyof Helpers['P']['sources']) => H.date((H.P.sources[k] as { published?: string }).published ?? H.P.retrieved_at);
export const uiterlijk = (H: Helpers) => H.date(H.P.isde.aankoop_uiterlijk);
export const opening27 = (H: Helpers) => H.date(H.P.isde.opening['2027']);
/** Bedragen 2027 : vastgesteld in de Staatscourant (regeling ISDE 2027, 27.11.2026). */
export const vl = (H: Helpers) => (nl(H) ? `vastgesteld in de Staatscourant van ${mcd(H, 'stcrt_isde_2027')}` : `set in the Government Gazette (Staatscourant) of ${mcd(H, 'stcrt_isde_2027')}`);
/** Overgang 2026 → 2027, overal dezelfde zin (regeling ; RVO « wat wijzigt er vanaf 2027 »). */
export const overgang = (H: Helpers) => (nl(H) ? `Koopt u uiterlijk ${uiterlijk(H)} en gebeurt het werk in 2027, dan krijgt u het bedrag van 2026; een getekende offerte uit 2026 telt als bewijs.` : `If you buy by ${uiterlijk(H)} and the work is done in 2027, you get the 2026 amount; a quote signed in 2026 counts as proof.`);

/** Tableau ISDE warmtepomp lucht-water 2026 / 2027. */
export function tabelWp(H: Helpers) {
  const a = H.P.isde.warmtepomp['2026'], b = H.P.isde.warmtepomp['2027'], d = nl(H);
  return H.table(
    d ? ['', '2026', '2027'] : ['', '2026', '2027'],
    [
      [d ? 'Startbedrag eerste pomp' : 'Base amount, first pump', H.eur(a.start), H.eur(b.start)],
      [d ? 'Per kW' : 'Per kW', H.eur(a.per_kw), H.eur(b.per_kw)],
      [d ? 'Bonus energielabel A+++' : 'A+++ label bonus', H.eur(a.label_bonus), H.eur(b.label_bonus)],
      [d ? 'Bonus slimme aansturing' : 'Smart-control bonus', d ? 'geen' : 'none', H.eur(b.slim_bonus)],
      [d ? 'Tweede pomp, per kW' : 'Second pump, per kW', H.eur(a.tweede_per_kw), d ? 'zie RVO' : 'see RVO'],
    ],
    d ? 'ISDE voor lucht-water- en hybride warmtepompen' : 'ISDE for air-to-water and hybrid heat pumps',
    ['l', 'r', 'r'],
  );
}

/** Tableau ISDE isolation (uitvoering 2025 of later). */
export function tabelIso(H: Helpers, alleen?: string[]) {
  const d = nl(H), I = H.P.isde.isolatie;
  const naam: Record<string, [string, string]> = { spouw: ['Spouwmuur', 'Cavity wall'], gevel: ['Gevel', 'Facade'], dak: ['Dak', 'Roof'], zolder: ['Zolder- of vlieringvloer', 'Attic floor'], vloer: ['Vloer', 'Floor'], bodem: ['Bodem', 'Crawl-space ground'] };
  const ids = (alleen ?? Object.keys(naam)) as Array<'spouw' | 'gevel' | 'dak' | 'zolder' | 'vloer' | 'bodem'>;
  return H.table(
    d ? ['Maatregel', 'Per m²', 'Bij 2 maatregelen', 'm²', 'Isolatiewaarde (Rd) minimaal', 'Biobased'] : ['Measure', 'Per m²', 'With 2 measures', 'm²', 'Min. insulation value (Rd)', 'Bio-based'],
    ids.map((k) => [naam[k][d ? 0 : 1], H.eur(I[k].per_m2, 2), H.eur(I[k].per_m2 * I.factor_dubbel, 2), `${H.num(I[k].min)}–${H.num(I[k].max)}`, H.num(I[k].rd, 1), `+${H.eur(I[k].bio, 2)}`]),
    d ? `ISDE isolatie voor uitvoering in 2025 of later (RVO); spouwmuur vanaf 1 januari 2027: ${H.eur(I.spouw.per_m2_2027, 2)} per m²` : `ISDE insulation for work done in 2025 or later (RVO); cavity wall from 1 January 2027: ${H.eur(I.spouw.per_m2_2027, 2)} per m²`,
    ['l', 'r', 'r', 'r', 'r', 'r'],
  );
}

/** Tableau Milieu Centraal pour une mesure, par type de logement. */
export function tabelMC(H: Helpers, m: 'spouw' | 'dak' | 'vloer' | 'glas' | 'triple' | 'gevel') {
  const d = nl(H);
  const types: Array<['tussen' | 'hoek' | 'twee' | 'vrij', string, string]> = [['tussen', 'Tussenwoning', 'Terraced'], ['hoek', 'Hoekwoning', 'End-of-terrace'], ['twee', '2-onder-1-kap', 'Semi-detached'], ['vrij', 'Vrijstaand', 'Detached']];
  return H.table(
    d ? ['Woning', 'Kosten', 'Subsidie', 'Netto', 'Gas minder', 'Per jaar'] : ['House', 'Cost', 'Grant', 'Net', 'Less gas', 'Per year'],
    types.map(([t, a, b]) => { const x = H.M.mc(m, t); return [d ? a : b, H.eur(x.kosten), H.eur(x.subsidie), H.eur(x.netto), `${H.num(x.m3)} m³`, H.eur(x.eur)]; }),
    d ? `Gemiddelden van Milieu Centraal, bij ${H.eur(H.P.mc.gasprijs, 2)} per m³ gas` : `Milieu Centraal averages, at ${H.eur(H.P.mc.gasprijs, 2)} per m³ of gas`,
    ['l', 'r', 'r', 'r', 'r', 'r'],
  );
}
