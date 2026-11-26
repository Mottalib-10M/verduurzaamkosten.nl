/** Regels zonder prijs : vergunningvrije dakkapel (Bbl via IPLO), energielabel (RVO), kruipruimte, warmtepomp-klaar (Milieu Centraal). */
import { P } from './params';

export type Dakvlak = 'achter' | 'zij_prive' | 'openbaar';
export interface DakkapelInvoer { dakvlak: Dakvlak; platDak: boolean; hoogte: number; onderBovenVoet: number; onderNok: number; zijkant: number; monument: boolean; beschermdGezicht: boolean; welstandsvrij: boolean }
export interface DakkapelUit { vrij: boolean; artikel: string; blokkades: string[] }
/** Ruimtelijk deel. Het technische deel is altijd vergunningvrij (art. 2.27 lid 2 a Bbl). */
export function dakkapel(x: DakkapelInvoer): DakkapelUit {
  const d = P.dakkapel; const b: string[] = [];
  if (!x.platDak) b.push('platDak');
  if (x.hoogte > d.max_hoogte) b.push('hoogte');
  if (!(x.onderBovenVoet > d.onder_min && x.onderBovenVoet < d.onder_max)) b.push('voet');
  if (!(x.onderNok > d.nok_min)) b.push('nok');
  if (!(x.zijkant > d.zij_min)) b.push('zijkant');
  if (x.monument) b.push('monument');
  if (x.beschermdGezicht && x.dakvlak !== 'achter') b.push('gezicht');
  if (x.dakvlak === 'openbaar' && !x.welstandsvrij) b.push('welstand');
  const artikel = x.dakvlak === 'openbaar' ? 'bruidsschat art. 22.27 onder c' : 'Bbl art. 2.29 onder b';
  return { vrij: b.length === 0, artikel, blokkades: b };
}

export type Situatie = 'verkoop' | 'verhuur' | 'verlenging' | 'renovatie' | 'geen';
/** Energielabel : plicht per situatie, en tot wanneer een label geldig is (10 jaar). */
export function energielabel(s: Situatie, labelJaar: number, monument: boolean) {
  const nieuw = s === 'verlenging' || s === 'renovatie' || (monument && (s === 'verkoop' || s === 'verhuur'));
  const plicht = s !== 'geen';
  const geldigTot = labelJaar > 0 ? labelJaar + P.energielabel.geldig_jaren : 0;
  return { plicht, sinds: nieuw ? P.energielabel.nieuwe_plichten : '', geldigTot };
}

/** Kruipruimte : vuistregel van Milieu Centraal, minimaal 35 cm onder de balken voor vloerisolatie. */
export const kruipruimteVloer = (cm: number) => cm >= P.mc.kruipruimte_min_cm;

/** Bouwjaartabel van Milieu Centraal : kan de woning zuinig verwarmen met een warmtepomp ? */
export function warmtepompKlaar(bouwjaar: number, hrppOveral: boolean, dakGoed: boolean, spouwGoed: boolean, vloerGoed: boolean) {
  const nageisoleerd = dakGoed && spouwGoed && vloerGoed;
  let klaar: boolean;
  if (bouwjaar >= 2001) klaar = true;
  else if (bouwjaar >= 1993) klaar = hrppOveral;
  else klaar = hrppOveral && nageisoleerd;
  const ontbreekt = [!hrppOveral && 'glas', !dakGoed && 'dak', !spouwGoed && 'spouw', !vloerGoed && 'vloer'].filter(Boolean) as string[];
  return { klaar, advies: klaar ? 'volledig' : 'hybride', ontbreekt: bouwjaar >= 2001 ? [] : bouwjaar >= 1993 ? ontbreekt.filter((x) => x === 'glas') : ontbreekt };
}
