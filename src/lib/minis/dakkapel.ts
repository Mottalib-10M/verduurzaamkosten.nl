/** Vergunningvrije dakkapel (ruimtelijk deel) : Bbl art. 2.29 onder b, bruidsschat art. 22.27 onder c, uitzonderingen 2.30 / 22.28 (via IPLO). */
import { dakkapel, P, type Dakvlak } from '../engine';
import { T, num, jaNee, pad, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const REDEN: Record<string, [string, string]> = {
  platDak: ['geen plat dak', 'no flat roof'], hoogte: ['hoger dan de maximale hoogte', 'taller than the maximum height'], voet: ['onderkant niet tussen de toegestane afstanden boven de dakvoet', 'bottom edge not within the allowed distance above the eaves'],
  nok: ['bovenkant te dicht bij de nok', 'top too close to the ridge'], zijkant: ['te dicht bij de zijkant van het dakvlak', 'too close to the side of the roof'], monument: ['monument', 'listed building'],
  gezicht: ['rijksbeschermd stads- of dorpsgezicht', 'nationally protected townscape'], welstand: ['welstandseisen op die plek', 'design (welstand) rules at that spot'],
};
export default (l: L): MiniSpec => ({
  title: T(l, 'Mag uw dakkapel zonder vergunning?', 'Can your dormer go up without a permit?'),
  cta: T(l, 'Wat kost uw dakkapel met leges?', 'What does your dormer cost with fees?'),
  exemple: () => T(l, `${P.exemple.description.nl}; dakkapel met plat dak op het achterdakvlak, 1,50 m hoog`, `${P.exemple.description.en}; a flat-roofed dormer on the rear roof, 1.50 m tall`),
  inputs: [
    { id: 'dakvlak', label: T(l, 'Op welk dakvlak?', 'On which roof slope?'), def: 0, choisir: T(l, 'Kies het dakvlak', 'Choose the roof slope'), options: [{ value: '1', label: T(l, 'Achterkant', 'Rear') }, { value: '2', label: T(l, 'Zijkant, niet naar de straat', 'Side, not facing the street') }, { value: '3', label: T(l, 'Voorkant of naar de straat', 'Front or facing the street') }] },
    { id: 'hoogte', label: T(l, 'Hoogte vanaf de voet van de dakkapel', 'Height from the base of the dormer'), def: 1.5, unit: 'm', max: 10, decimals: 2 },
    { id: 'voet', label: T(l, 'Onderkant boven de dakvoet', 'Bottom edge above the eaves'), def: 0.7, unit: 'm', max: 10, decimals: 2, avance: true },
    { id: 'nok', label: T(l, 'Bovenkant onder de nok', 'Top below the ridge'), def: 0.8, unit: 'm', max: 10, decimals: 2, avance: true },
    { id: 'zij', label: T(l, 'Afstand tot de zijkanten van het dak', 'Distance to the sides of the roof'), def: 0.6, unit: 'm', max: 20, decimals: 2, avance: true },
    { id: 'plat', label: T(l, 'Plat dak op de dakkapel?', 'Flat roof on the dormer?'), def: 1, options: jaNee(l), avance: true, decisif: true },
    { id: 'monument', label: T(l, 'Monument (ook gemeentelijk of voorbeschermd)?', 'Listed building (also municipal or provisional)?'), def: 0, options: jaNee(l), avance: true, decisif: true },
    { id: 'gezicht', label: T(l, 'In een rijksbeschermd stads- of dorpsgezicht?', 'In a nationally protected townscape?'), def: 0, options: jaNee(l), avance: true, decisif: true },
    { id: 'welstand', label: T(l, 'Plek zonder welstandseisen in het omgevingsplan?', 'Spot without design rules in the local plan?'), def: 0, options: jaNee(l), avance: true, decisif: true, showIf: (v) => v.dakvlak === 3 },
  ],
  run: (v) => {
    const vlak: Dakvlak = v.dakvlak === 3 ? 'openbaar' : v.dakvlak === 2 ? 'zij_prive' : 'achter';
    const x = dakkapel({ dakvlak: vlak, platDak: v.plat === 1, hoogte: v.hoogte, onderBovenVoet: v.voet, onderNok: v.nok, zijkant: v.zij, monument: v.monument === 1, beschermdGezicht: v.gezicht === 1, welstandsvrij: v.welstand === 1 });
    const d = P.dakkapel;
    return {
      verdict: true,
      reponse: x.vrij ? T(l, 'Geen vergunning nodig', 'No permit needed') : T(l, 'Vergunning nodig', 'Permit needed'),
      ton: x.vrij ? 'favorable' : 'defavorable', // titel « Mag uw dakkapel zonder vergunning? » : Ja / Nee
      head: [T(l, 'Wat blokkeert', 'What blocks it'), x.blokkades.map((b) => REDEN[b][l === 'en' ? 1 : 0]).join(', ') || T(l, 'niets', 'nothing')],
      ensuite: x.vrij
        ? { texte: T(l, 'U hoeft geen vergunning aan te vragen. Tel nu de kosten op.', 'You do not need to apply for a permit. Now add up the cost.'), lien: [T(l, 'Kosten van uw dakkapel', 'Cost of your dormer'), pad('dakkapel-kosten', l)] }
        : { texte: T(l, 'Vraag een omgevingsvergunning aan bij uw gemeente voordat u bouwt, en tel de leges mee in de kosten.', 'Apply to your council for a planning permit before you build, and include the fee in the cost.'), lien: [T(l, 'Kosten met leges', 'Cost with fees'), pad('dakkapel-kosten', l)] },
      rows: [],
      details: [
        [T(l, 'Maten', 'Limits'), T(l, `hoogte tot ${num(d.max_hoogte, l, 2)} m; onderkant ${num(d.onder_min, l, 1)} tot ${num(d.onder_max, l)} m boven de voet; meer dan ${num(d.nok_min, l, 1)} m onder de nok en van de zijkanten`, `height up to ${num(d.max_hoogte, l, 2)} m; bottom ${num(d.onder_min, l, 1)} to ${num(d.onder_max, l)} m above the eaves; over ${num(d.nok_min, l, 1)} m below the ridge and from the sides`)],
      ],
      alert: v.gezicht === 1 && x.vrij ? T(l, 'In een rijksbeschermd stads- of dorpsgezicht alleen vergunningvrij als het achterdakvlak niet naar een openbare weg of pad is gekeerd.', 'In a nationally protected townscape, permit-free only if the rear slope does not face a public road or path.') : undefined,
      note: T(l, 'Het technische deel is altijd vergunningvrij; de bouwregels gelden wel.', 'The technical part is always permit-free; building rules still apply.'),
      sources: T(l, `Toets: ${x.artikel}; uitzonderingen Bbl art. 2.30, bruidsschat art. 22.28 (IPLO).`, `Test: ${x.artikel}; exceptions Bbl art. 2.30, bruidsschat art. 22.28 (IPLO).`),
    };
  },
});
