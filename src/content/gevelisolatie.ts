import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelMC, mcd } from './_gemeen';

const G = (H: Helpers) => H.P.isde.isolatie.gevel;
const vz = (H: Helpers) => H.P.mc.voorzetwand_hoek;

export default defineGuide({
  id: 'gevelisolatie',
  group: 'isolatie',
  order: 12,
  mini: 'gevel',
  miniHref: 'spouwmuurisolatie',
  tool: 'mini',
  related: ['spouwmuurisolatie', 'isolatie', 'isde-subsidie', 'dakisolatie'],
  sources: ['mc_gevel', 'mc_voorzetwand', 'isde_iso'],
  nl: {
    slug: 'gevelisolatie',
    nav: 'Gevelisolatie',
    card: 'Buitenkant of voorzetwand: netto prijs en besparing zonder spouw.',
    title: 'Gevelisolatie 2026: buitenkant of binnenkant, netto na ISDE',
    description: 'Gevelisolatie zonder spouw: buitenkant of voorzetwand binnen? Netto prijs na ISDE voor uw m², gasbesparing en terugverdientijd, met cijfers van Milieu Centraal.',
    h1: 'Gevelisolatie: buitenkant of voorzetwand, en wat kost het netto?',
    intro: 'Kies de methode, vul de m² gevel en de prijs uit uw offerte in. U ziet de ISDE-subsidie voor gevelisolatie, de netto prijs, de besparing en de terugverdientijd.',
    resume: (H) => `Een huis zonder spouw isoleert u aan de buitenkant of aan de binnenkant met een voorzetwand. Voor beide geeft de ISDE ${H.eur(G(H).per_m2, 2)} per m², voor ${H.num(G(H).min)} tot ${H.num(G(H).max)} m², als het nieuwe materiaal een Rd-waarde van minstens ${H.num(G(H).rd, 1)} haalt; met een tweede maatregel binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden het dubbele. Binnenmuren en scheidingswanden tellen niet als gevel. Milieu Centraal noemt voor een hoekwoning met ${H.num(H.P.mc.gevel_m2.hoek)} m² gevel aan de buitenkant ${H.eur(H.M.mc('gevel', 'hoek').kosten)} aan kosten en ${H.num(H.M.mc('gevel', 'hoek').m3)} m³ gas minder per jaar. Een voorzetwand van Rd ${H.num(H.P.isde.isolatie.gevel.rd, 1)} op ${H.num(H.P.mc.voorzetwand_m2)} m² buitenmuur in de woonkamer kost uitbesteed ${H.eur(vz(H)[0])} en bespaart ${H.num(vz(H)[2])} m³. De buitenkant is duurder maar pakt de hele gevel aan en laat de kamers even groot; de voorzetwand is goedkoper per kamer en kan stap voor stap.`,
    body: (H) => `<h2>Gevelisolatie aan de buitenkant, per woningtype</h2>
${tabelMC(H, 'gevel')}
<p>Bron: ${H.src('mc_gevel', 'Milieu Centraal, buitenmuur isoleren aan de buitenkant')} (${mcd(H, 'mc_gevel')}). Milieu Centraal rekent met isolatieplaten die worden afgewerkt met stuc of steenstrips. De gemiddelde geveloppervlakte loopt van ${H.num(H.P.mc.gevel_m2.tussen)} m² bij een tussenwoning tot ${H.num(H.P.mc.gevel_m2.vrij)} m² bij een vrijstaand huis.</p>
<h2>Voorzetwand aan de binnenkant</h2>
<p>Voor een hoekwoning noemt ${H.src('mc_voorzetwand', 'Milieu Centraal')} ${H.eur(vz(H)[0])} uitbesteed voor isolatiewaarde Rd ${H.num(H.P.isde.isolatie.gevel.rd, 1)}, met ${H.eur(vz(H)[1])} subsidie, en een besparing van ${H.eur(vz(H)[3])} per jaar (${mcd(H, 'mc_voorzetwand')}). Een dunnere wand met Rd 2 krijgt geen subsidie, omdat hij onder de eis van de ISDE blijft. De muur komt een stuk naar binnen: dat kost woonruimte en vraagt aandacht voor vocht achter de wand.</p>
<h2>Hoe de rekenhulp de besparing schat</h2>
<p>Milieu Centraal geeft de besparing voor een gemiddelde hoekwoning. Wij delen die door de oppervlakte van dat voorbeeld en vermenigvuldigen met uw m². Dat is een benadering: oriëntatie, ramen en hoe u stookt maken verschil.</p>`,
    faqs: (H) => [
      { q: 'Heeft mijn huis een spouw?', a: `Laat het een isolatiebedrijf vaststellen voordat u een gevel laat bekleden. Is er een spouw die nog leeg is, dan is ${H.a('spouwmuurisolatie', 'spouwmuurisolatie')} veel goedkoper: Milieu Centraal noemt voor een hoekwoning ${H.eur(H.M.mc('spouw', 'hoek').kosten)} tegen ${H.eur(H.M.mc('gevel', 'hoek').kosten)} voor isolatie aan de buitenkant van dezelfde woning.` },
      { q: 'Krijg ik ISDE voor isolatie van een binnenmuur?', a: `Nee. RVO telt binnenmuren en scheidingswanden niet als gevel. Alleen de buitenmuren, geïsoleerd aan de buitenkant of met een voorzetwand aan de binnenkant van die buitenmuur, komen in aanmerking, met minimaal ${H.num(G(H).min)} m² en een Rd-waarde van ${H.num(G(H).rd, 1)} of meer.` },
      { q: 'Kan ik eerst één kamer doen?', a: `Ja, met een voorzetwand kan dat. Houd wel het minimum van ${H.num(G(H).min)} m² aan voor de ISDE, en vraag aan binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de uitvoering. Per type isolatie krijgt u maar één keer subsidie, dus een tweede kamer later levert voor de gevel niets meer op.` },
      { q: 'Heb ik een vergunning nodig voor isolatie aan de buitenkant?', a: `Dat hangt af van uw gemeente en van de plek: het uiterlijk van de gevel verandert. In een beschermd stads- of dorpsgezicht of bij een monument kunnen extra eisen gelden. Vraag het na bij de gemeente voordat u tekent; deze rekenhulp toetst dat niet.` },
    ],
  },
  en: {
    slug: 'facade-insulation',
    nav: 'Facade insulation',
    card: 'Outside or inside lining: net price and saving without a cavity.',
    title: 'Facade insulation 2026: Dutch outside or inside wall, net',
    description: 'Wall insulation without a cavity in the Netherlands: outside or inside lining? Net price after ISDE for your m², gas saving and payback, from Milieu Centraal.',
    h1: 'Facade insulation: outside or inside lining, and the net cost',
    intro: 'Facade insulation without a cavity. Choose the method, enter the m² of facade and the price in your quote. You see the ISDE grant for facade insulation, the net price, the saving and the payback time.',
    resume: (H) => `A house without a cavity is insulated on the outside or on the inside with a lining wall (voorzetwand). Both get an ISDE grant of ${H.eur(G(H).per_m2, 2)} per m², for ${H.num(G(H).min)} to ${H.num(G(H).max)} m², if the new material reaches an Rd value of at least ${H.num(G(H).rd, 1)}; double that with a second measure within ${H.num(H.P.isde.aanvraag_maanden)} months. Interior and party walls do not count as facade. Milieu Centraal, the government-funded energy advice centre, gives an end-of-terrace house with ${H.num(H.P.mc.gevel_m2.hoek)} m² of facade insulated outside a cost of ${H.eur(H.M.mc('gevel', 'hoek').kosten)} and ${H.num(H.M.mc('gevel', 'hoek').m3)} m³ less gas a year. An Rd ${H.num(H.P.isde.isolatie.gevel.rd, 1)} lining on ${H.num(H.P.mc.voorzetwand_m2)} m² of outer wall in the living room costs ${H.eur(vz(H)[0])} done by a company and saves ${H.num(vz(H)[2])} m³. Outside is dearer but covers the whole facade and keeps rooms the same size; the lining is cheaper per room and can be done step by step.`,
    body: (H) => `<h2>Facade insulation outside, by type of house</h2>
${tabelMC(H, 'gevel')}
<p>Source: ${H.src('mc_gevel', 'Milieu Centraal, external wall insulation')} (${mcd(H, 'mc_gevel')}). Milieu Centraal assumes insulation boards finished with render or brick slips. Average facade area runs from ${H.num(H.P.mc.gevel_m2.tussen)} m² for a terraced house to ${H.num(H.P.mc.gevel_m2.vrij)} m² for a detached one.</p>
<h2>Inside lining</h2>
<p>For an end-of-terrace house ${H.src('mc_voorzetwand', 'Milieu Centraal')} gives ${H.eur(vz(H)[0])} done by a company for insulation value Rd ${H.num(H.P.isde.isolatie.gevel.rd, 1)}, with ${H.eur(vz(H)[1])} in grant, and a saving of ${H.eur(vz(H)[3])} a year (${mcd(H, 'mc_voorzetwand')}). A thinner Rd 2 lining gets no grant because it falls short of the ISDE requirement. The wall moves into the room: that costs floor space and needs care with moisture behind it.</p>
<h2>How the calculator estimates the saving</h2>
<p>Milieu Centraal gives the saving for an average end-of-terrace house. We divide it by that example’s area and multiply by your m². It is an approximation: orientation, windows and how you heat all make a difference.</p>`,
    faqs: (H) => [
      { q: 'Does my house have a cavity?', a: `Have an insulation company establish that before you clad a facade. If there is an empty cavity, ${H.a('spouwmuurisolatie', 'cavity wall insulation')} is far cheaper: Milieu Centraal gives ${H.eur(H.M.mc('spouw', 'hoek').kosten)} for an end-of-terrace house against ${H.eur(H.M.mc('gevel', 'hoek').kosten)} for insulating the outside of the same house.` },
      { q: 'Do I get ISDE for insulating an interior wall?', a: `No. RVO does not count interior or party walls as facade. Only outer walls qualify, insulated outside or with a lining on the inside of that outer wall, with at least ${H.num(G(H).min)} m² and an Rd value of ${H.num(G(H).rd, 1)} or more.` },
      { q: 'Can I do one room first?', a: `Yes, with a lining wall you can. Keep to the ${H.num(G(H).min)} m² minimum for ISDE, and apply within ${H.num(H.P.isde.aanvraag_maanden)} months of the work. You get the grant only once per type of insulation, so a second room later earns nothing more for the facade.` },
      { q: 'Do I need a permit for external insulation?', a: `That depends on your council and the location: the look of the facade changes. In a protected townscape or on a listed building extra rules may apply. Ask the council before you sign a quote; this calculator does not check planning rules.` },
    ],
  },
});
