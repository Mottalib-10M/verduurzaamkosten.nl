import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelMC, mcd } from './_gemeen';

const F = (H: Helpers) => H.P.isde.isolatie.vloer;
const vb = (H: Helpers) => H.M.isdeIsolatie('vloer', H.P.exemple.valeurs.vloer_m2);

export default defineGuide({
  id: 'vloerisolatie',
  group: 'isolatie',
  order: 13,
  mini: 'vloer',
  miniHref: 'kruipruimte-isoleren',
  tool: 'mini',
  related: ['kruipruimte-isoleren', 'isolatie', 'spouwmuurisolatie', 'isde-subsidie'],
  sources: ['mc_vloer', 'isde_iso', 'btw_isolatie'],
  nl: {
    slug: 'vloerisolatie',
    nav: 'Vloerisolatie',
    card: 'Netto prijs voor uw vloeroppervlak, met ISDE en besparing.',
    title: 'Vloerisolatie 2026: netto kosten na ISDE voor uw m² vloer',
    description: 'Vloerisolatie: wat uw offerte netto kost na ISDE voor uw vloer, het dubbele bedrag bij een tweede maatregel, de gasbesparing en terugverdientijd per woningtype.',
    h1: 'Vloerisolatie: wat kost uw vloer netto?',
    intro: 'Vloerisolatie netto. Vul het vloeroppervlak en de prijs uit uw offerte in. U ziet de ISDE-subsidie, de netto prijs, de gasbesparing van Milieu Centraal voor uw woningtype en de terugverdientijd.',
    resume: (H) => `Vloerisolatie wordt van onderen aangebracht, vanuit de kruipruimte, tegen de onderkant van de vloer. De ISDE geeft ${H.eur(F(H).per_m2, 2)} per m² voor ${H.num(F(H).min)} tot ${H.num(F(H).max)} m², als het materiaal een Rd-waarde van minstens ${H.num(F(H).rd, 1)} haalt, en ${H.eur(F(H).per_m2 * H.P.isde.isolatie.factor_dubbel, 2)} per m² als u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden nog een maatregel uitvoert. Biobased materiaal levert ${H.eur(F(H).bio, 2)} per m² extra op, niet verdubbeld. <!--ex-->Een vloer van ${H.num(H.P.exemple.valeurs.vloer_m2)} m² krijgt dus ${H.eur(vb(H).bedrag)} bij één maatregel.<!--/ex--> Milieu Centraal noemt voor een hoekwoning ${H.eur(H.M.mc('vloer', 'hoek').kosten)} als u het laat doen, en een besparing van ${H.num(H.M.mc('vloer', 'hoek').m3)} m³ gas per jaar wanneer de vloer van geen naar goede isolatie gaat. De vloer wordt ook warmer aan de voeten. Dat lukt alleen als de kruipruimte hoog genoeg is om erin te werken; anders isoleert u de bodem van de kruipruimte.`,
    body: (H) => `<h2>Vloerisolatie: gemiddelden per woningtype</h2>
${tabelMC(H, 'vloer')}
<p>Bron: ${H.src('mc_vloer', 'Milieu Centraal, vloerisolatie')} (${mcd(H, 'mc_vloer')}). Zelf isoleren kost bij een gemiddelde hoekwoning alleen het materiaal, ongeveer ${H.eur(H.P.mc.vloer_zelf_hoek)}, maar dan is er geen ISDE.</p>
<h2>Is de kruipruimte hoog genoeg?</h2>
<p>Milieu Centraal hanteert als vuistregel minstens ${H.num(H.P.mc.kruipruimte_min_cm)} cm onder de balken; installateurs kunnen strengere eisen hebben. Is het lager, dan kijkt u naar ${H.a('kruipruimte-isoleren', 'bodemisolatie')}. Vloer en bodem direct boven elkaar krijgen samen maar één keer ISDE.</p>
<h2>Wat de rekenhulp doet</h2>
<p>De rekenhulp trekt de ISDE af van de prijs in uw offerte en deelt het resultaat door de besparing die Milieu Centraal voor uw woningtype noemt, omgerekend naar uw m² en uw gasprijs. Is uw vloer veel groter of kleiner dan gemiddeld, dan schuift de besparing mee. Wat de rekenhulp niet weet: hoe vochtig uw kruipruimte is en of er leidingen in de weg zitten. Dat ziet het isolatiebedrijf bij de opname.</p>
<h2>Btw</h2>
<p>De arbeid voor het aanbrengen van isolatie aan een vloer valt bij een woning van meer dan ${H.num(H.P.btw.woning_min_jaren)} jaar onder het tarief van ${H.pct(H.P.btw.laag, 0)}, het materiaal onder ${H.pct(H.P.btw.algemeen, 0)} (${H.src('btw_isolatie', 'Belastingdienst')}).</p>`,
    faqs: (H) => [
      { q: 'Welk vloeroppervlak geldt voor de ISDE?', a: `Het oppervlak dat daadwerkelijk wordt geïsoleerd, met een minimum van ${H.num(F(H).min)} en een maximum van ${H.num(F(H).max)} m². Isoleert u meer, dan krijgt u subsidie tot dat maximum. Nieuwe uitbreidingen tellen niet: RVO sluit toegevoegde vloeroppervlakte zoals een aanbouw of een nieuwe verdieping uit.` },
      { q: 'Bespaart vloerisolatie in een tussenwoning genoeg?', a: `Minder dan in een vrijstaand huis. Milieu Centraal noemt voor een tussenwoning ${H.num(H.M.mc('vloer', 'tussen').m3)} m³ gas per jaar tegen ${H.num(H.M.mc('vloer', 'vrij').m3)} m³ voor een vrijstaand huis. De terugverdientijd is daardoor langer, maar het comfort aan de voeten verbetert in beide gevallen, en koude tocht langs de plinten neemt af.` },
      { q: 'Wat zijn thermokussens?', a: `Kussens van folie met luchtkamers die in de kruipruimte tegen de onderkant van de vloer worden gehangen. Milieu Centraal noemt een kussen met drie of vier luchtkamers gelijkwaardig aan goede isolatie, en een met één luchtkamer aan redelijke isolatie. Voor de ISDE moet de Rd-waarde minstens ${H.num(F(H).rd, 1)} zijn; vraag het bewijs.` },
      { q: 'Kan ik vloerisolatie combineren met een warmtepomp?', a: `Ja, en dat loont dubbel. Een warmtepomp binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden verdubbelt het basisbedrag van de vloerisolatie. Bovendien helpt een geïsoleerde vloer de warmtepomp, zeker bij vloerverwarming. Reken uw combinatie na op de ISDE-pagina, met de m² van beide maatregelen en het jaar van uitvoering.` },
    ],
  },
  en: {
    slug: 'floor-insulation',
    nav: 'Floor insulation',
    card: 'Net price for your floor area, with ISDE and the saving.',
    title: 'Floor insulation 2026: Dutch cost after the ISDE grant',
    description: 'Floor insulation in the Netherlands: your quote net of the ISDE grant for your floor area, the double rate with a second measure, the gas saving and payback.',
    h1: 'Floor insulation: what does your floor cost net?',
    intro: 'Floor insulation, net. Enter the floor area and the price in your quote. You see the ISDE grant, the net price, Milieu Centraal’s gas saving for your type of house and the payback time.',
    resume: (H) => `Floor insulation (vloerisolatie) is fitted from below, from the crawl space, against the underside of the floor. The Dutch ISDE grant pays ${H.eur(F(H).per_m2, 2)} per m² for ${H.num(F(H).min)} to ${H.num(F(H).max)} m², if the material reaches an Rd value of at least ${H.num(F(H).rd, 1)}, and ${H.eur(F(H).per_m2 * H.P.isde.isolatie.factor_dubbel, 2)} per m² if you carry out another measure within ${H.num(H.P.isde.aanvraag_maanden)} months. Bio-based material adds ${H.eur(F(H).bio, 2)} per m², not doubled. <!--ex-->A floor of ${H.num(H.P.exemple.valeurs.vloer_m2)} m² therefore gets ${H.eur(vb(H).bedrag)} as a single measure.<!--/ex--> Milieu Centraal, the government-funded energy advice centre, gives ${H.eur(H.M.mc('vloer', 'hoek').kosten)} for an end-of-terrace house done by a company, and a saving of ${H.num(H.M.mc('vloer', 'hoek').m3)} m³ of gas a year when the floor goes from no to good insulation. The floor also feels warmer underfoot. It only works if the crawl space is high enough to work in; otherwise you insulate the ground of the crawl space instead.`,
    body: (H) => `<h2>Floor insulation averages by type of house</h2>
${tabelMC(H, 'vloer')}
<p>Source: ${H.src('mc_vloer', 'Milieu Centraal, floor insulation')} (${mcd(H, 'mc_vloer')}). Doing it yourself costs only the material in an average end-of-terrace house, about ${H.eur(H.P.mc.vloer_zelf_hoek)}, but then there is no ISDE grant.</p>
<h2>Is the crawl space high enough?</h2>
<p>Milieu Centraal’s rule of thumb is at least ${H.num(H.P.mc.kruipruimte_min_cm)} cm below the joists; installers may ask for more. If it is lower, look at ${H.a('kruipruimte-isoleren', 'crawl-space ground insulation')}. Floor and ground directly above each other get the grant only once between them.</p>
<h2>What the calculator does</h2>
<p>It takes the ISDE grant off the price in your quote and divides the result by the saving Milieu Centraal gives for your type of house, scaled to your m² and your gas price. If your floor is much larger or smaller than average, the saving moves with it. What it cannot know: how damp your crawl space is and whether pipes are in the way. The company sees that during its survey.</p>
<h2>VAT</h2>
<p>Labour for fitting insulation to a floor in a home over ${H.num(H.P.btw.woning_min_jaren)} years old is taxed at ${H.pct(H.P.btw.laag, 0)}, the material at ${H.pct(H.P.btw.algemeen, 0)} (${H.src('btw_isolatie', 'Dutch Tax Administration')}).</p>`,
    faqs: (H) => [
      { q: 'Which floor area counts for ISDE?', a: `The area actually insulated, with a minimum of ${H.num(F(H).min)} and a maximum of ${H.num(F(H).max)} m². Insulate more and you get the grant up to that maximum, not beyond it. New extensions do not count; RVO excludes added floor area such as an extension or a new storey.` },
      { q: 'Does floor insulation save enough in a terraced house?', a: `Less than in a detached one. Milieu Centraal gives ${H.num(H.M.mc('vloer', 'tussen').m3)} m³ of gas a year for a terraced house against ${H.num(H.M.mc('vloer', 'vrij').m3)} m³ for a detached house. Payback is therefore longer, but comfort underfoot improves in both kinds of house, and draughts along the skirting boards drop.` },
      { q: 'What are thermal cushions?', a: `Foil cushions with air chambers hung in the crawl space against the underside of the floor. Milieu Centraal rates a cushion with three or four air chambers as good insulation, and one with a single chamber as fair. For ISDE the Rd value must be at least ${H.num(F(H).rd, 1)}; ask for proof.` },
      { q: 'Can I combine floor insulation with a heat pump?', a: `Yes, and it pays twice. A heat pump within ${H.num(H.P.isde.aanvraag_maanden)} months doubles the base amount for the floor insulation. An insulated floor also helps the heat pump, especially with underfloor heating. Check your combination on the ISDE page, with the m² of both measures.` },
    ],
  },
});
