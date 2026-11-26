import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelMC, mcd } from './_gemeen';

const D = (H: Helpers) => H.P.isde.isolatie.dak;
const Z = (H: Helpers) => H.P.isde.isolatie.zolder;
const V = (H: Helpers) => H.P.exemple.valeurs;

export default defineGuide({
  id: 'dakisolatie',
  group: 'isolatie',
  order: 15,
  mini: 'dak',
  miniHref: 'isolatie',
  tool: 'mini',
  related: ['isolatie', 'dakkapel', 'spouwmuurisolatie', 'isde-subsidie'],
  sources: ['mc_dak', 'isde_iso', 'btw_isolatie'],
  nl: {
    slug: 'dakisolatie',
    nav: 'Dakisolatie',
    card: 'Schuin dak of zoldervloer: de ISDE van elk en de netto prijs.',
    title: 'Dakisolatie 2026: dak of zoldervloer, netto kosten na ISDE',
    description: 'Dakisolatie of zoldervloer: de ISDE per m² voor elk, uw offerte netto, de besparing per woningtype en waarom één ruimte maar één keer subsidie krijgt.',
    h1: 'Dakisolatie: het dak of de zoldervloer?',
    intro: 'Kies hoe u de zolder gebruikt en vul dak- en zolderoppervlak in. U ziet wat past, de ISDE-subsidie voor beide en de netto prijs van dakisolatie.',
    resume: (H) => `Een schuin dak isoleert u aan de binnenkant tussen of tegen de dakbeschot, of aan de buitenkant als de pannen er toch af gaan. Een zolder die u niet verwarmt en alleen voor opslag gebruikt, kunt u ook afsluiten met isolatie op de zoldervloer; dan blijft de zolder koud. De ISDE geeft voor een dak ${H.eur(D(H).per_m2, 2)} per m², voor ${H.num(D(H).min)} tot ${H.num(D(H).max)} m², en voor een zoldervloer ${H.eur(Z(H).per_m2, 2)} per m², voor ${H.num(Z(H).min)} tot ${H.num(Z(H).max)} m². Voor beide moet het materiaal een Rd-waarde van minstens ${H.num(D(H).rd, 1)} halen. Liggen dak en zoldervloer in dezelfde ruimte, dan krijgt u voor maar één van de twee subsidie. Milieu Centraal noemt voor het schuine dak van een hoekwoning ${H.eur(H.M.mc('dak', 'hoek').kosten)} aan kosten en ${H.num(H.M.mc('dak', 'hoek').m3)} m³ gas minder per jaar. Voor ${H.num(V(H).dak_m2)} m² dak is de ISDE ${H.eur(H.M.isdeIsolatie('dak', V(H).dak_m2).bedrag)}, of het dubbele basisbedrag met een tweede maatregel binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden.`,
    body: (H) => `<h2>Dakisolatie van een schuin dak, per woningtype</h2>
${tabelMC(H, 'dak')}
<p>Bron: ${H.src('mc_dak', 'Milieu Centraal, dakisolatie')} (${mcd(H, 'mc_dak')}). Dakisolatie is per m² duurder dan spouw of vloer, maar het dak verliest in een ongeïsoleerd huis veel warmte, en een geïsoleerde zolder wordt een bruikbare kamer.</p>
<h2>Wat niet meetelt</h2>
<p>Een nieuwe dakkapel of een opbouw krijgt geen ISDE voor de extra oppervlakte; RVO sluit toegevoegde delen uit. Wie ook ${H.a('dakkapel', 'een dakkapel')} plant, isoleert het bestaande dak en laat de dakkapel zelf buiten de aanvraag.</p>
<h2>Hoe de rekenhulp rekent</h2>
<p>De rekenhulp neemt de ISDE voor uw m² dak en zoldervloer en trekt die van het dak af van de prijs in uw offerte. Zonder offerte staat de gemiddelde prijs van Milieu Centraal voor een hoekwoning ingevuld, met de datum van de bron. Vervang die door uw eigen bedrag zodra u het heeft.</p>
<h2>Btw</h2>
<p>De arbeid voor het aanbrengen van isolatie aan een dak valt bij een woning van meer dan ${H.num(H.P.btw.woning_min_jaren)} jaar onder ${H.pct(H.P.btw.laag, 0)} btw, het materiaal onder ${H.pct(H.P.btw.algemeen, 0)} (${H.src('btw_isolatie', 'Belastingdienst')}).</p>`,
    faqs: (H) => [
      { q: 'Isoleer ik beter het dak of de zoldervloer?', a: `Gebruikt u de zolder als slaapkamer of werkruimte, dan het dak: anders wordt de zolder koud. Is de zolder alleen opslag en onverwarmd, dan is de zoldervloer goedkoper en bespaart hij ook, want de warmte blijft beneden. De ISDE is voor de zoldervloer lager, ${H.eur(Z(H).per_m2, 2)} tegen ${H.eur(D(H).per_m2, 2)} per m² voor het dak.` },
      { q: 'Isoleren aan de binnen- of buitenkant van het dak?', a: `Aan de binnenkant is het meestal goedkoper en hoeft er niets aan de pannen te gebeuren; wel wordt de zolder een paar centimeter lager. Aan de buitenkant is zinvol als het dak toch opnieuw gedekt moet worden. Beide komen in aanmerking voor de ISDE bij een Rd-waarde van ${H.num(D(H).rd, 1)} of meer.` },
      { q: 'Hoeveel bespaart dakisolatie in een tussenwoning?', a: `Milieu Centraal noemt voor een tussenwoning ${H.eur(H.M.mc('dak', 'tussen').kosten)} aan kosten en ${H.num(H.M.mc('dak', 'tussen').m3)} m³ gas minder per jaar, ongeveer ${H.eur(H.M.mc('dak', 'tussen').eur)} bij ${H.eur(H.P.mc.gasprijs, 2)} per m³. Een vrijstaand huis met een groter dak bespaart ${H.num(H.M.mc('dak', 'vrij').m3)} m³, maar betaalt ook ${H.eur(H.M.mc('dak', 'vrij').kosten)}. De terugverdientijd ligt dus dicht bij elkaar.` },
      { q: 'Kan ik dakisolatie combineren met een warmtepomp?', a: `Ja, en dan verdubbelt het basisbedrag van de dakisolatie, als beide binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden worden uitgevoerd. Een geïsoleerd dak helpt de warmtepomp ook: het huis houdt de warmte beter vast. Voor huizen tot en met 1992 noemt Milieu Centraal een goed geïsoleerd dak als een van de voorwaarden voor volledig elektrisch.` },
    ],
  },
  en: {
    slug: 'roof-insulation',
    nav: 'Roof insulation',
    card: 'Pitched roof or attic floor: the ISDE for each and the net price.',
    title: 'Roof insulation 2026: Dutch roof or attic floor after ISDE',
    description: 'Roof or attic floor insulation in the Netherlands: the ISDE grant per m² for each, your quote net, the saving by house type and why one space is paid only once.',
    h1: 'Roof insulation: the roof or the attic floor?',
    intro: 'Roof insulation or the attic floor? Choose how you use the attic and enter the roof and attic floor areas. You see what fits, the ISDE grant for both and the net price of roof insulation.',
    resume: (H) => `A pitched roof is insulated on the inside, between or against the roof boarding, or on the outside if the tiles are coming off anyway. An attic you do not heat and use only for storage can also be closed off with insulation on the attic floor; the attic then stays cold. The Dutch ISDE grant pays ${H.eur(D(H).per_m2, 2)} per m² for a roof, for ${H.num(D(H).min)} to ${H.num(D(H).max)} m², and ${H.eur(Z(H).per_m2, 2)} per m² for an attic floor, for ${H.num(Z(H).min)} to ${H.num(Z(H).max)} m². For both, the material must reach an Rd value of at least ${H.num(D(H).rd, 1)}. If roof and attic floor are in the same space, only one of the two gets a grant. Milieu Centraal, the government-funded energy advice centre, gives ${H.eur(H.M.mc('dak', 'hoek').kosten)} in cost and ${H.num(H.M.mc('dak', 'hoek').m3)} m³ less gas a year for the pitched roof of an end-of-terrace house. For ${H.num(V(H).dak_m2)} m² of roof the grant is ${H.eur(H.M.isdeIsolatie('dak', V(H).dak_m2).bedrag)}, or double the base amount with a second measure within ${H.num(H.P.isde.aanvraag_maanden)} months.`,
    body: (H) => `<h2>Roof insulation on a pitched roof, by type of house</h2>
${tabelMC(H, 'dak')}
<p>Source: ${H.src('mc_dak', 'Milieu Centraal, roof insulation')} (${mcd(H, 'mc_dak')}). Roof insulation costs more per m² than a cavity wall or floor, but an uninsulated roof loses a lot of heat, and an insulated attic becomes a usable room.</p>
<h2>What does not count</h2>
<p>A new dormer or an added storey gets no ISDE for the extra area; RVO excludes added parts. If you also plan ${H.a('dakkapel', 'a dormer')}, insulate the existing roof and leave the dormer itself out of the application.</p>
<h2>VAT</h2>
<p>Labour for fitting insulation to a roof in a home over ${H.num(H.P.btw.woning_min_jaren)} years old is taxed at ${H.pct(H.P.btw.laag, 0)} VAT, the material at ${H.pct(H.P.btw.algemeen, 0)} (${H.src('btw_isolatie', 'Dutch Tax Administration')}).</p>`,
    faqs: (H) => [
      { q: 'Should I insulate the roof or the attic floor?', a: `If you use the attic as a bedroom or workspace, the roof: otherwise the attic turns cold. If it is unheated storage, the attic floor is cheaper and saves gas too, because the heat stays downstairs. The ISDE grant is lower for the attic floor, ${H.eur(Z(H).per_m2, 2)} against ${H.eur(D(H).per_m2, 2)} per m² for the roof.` },
      { q: 'Insulate the roof from inside or outside?', a: `From inside is usually cheaper and leaves the tiles alone, though the attic loses a few centimetres of headroom. From outside makes sense when the roof needs re-covering anyway. Both qualify for the ISDE grant with an Rd value of ${H.num(D(H).rd, 1)} or more.` },
      { q: 'How much does roof insulation save in a terraced house?', a: `Milieu Centraal gives a terraced house ${H.eur(H.M.mc('dak', 'tussen').kosten)} in cost and ${H.num(H.M.mc('dak', 'tussen').m3)} m³ less gas a year, about ${H.eur(H.M.mc('dak', 'tussen').eur)} at ${H.eur(H.P.mc.gasprijs, 2)} per m³. A detached house with a bigger roof saves ${H.num(H.M.mc('dak', 'vrij').m3)} m³, but also pays ${H.eur(H.M.mc('dak', 'vrij').kosten)}. Payback times are therefore close.` },
      { q: 'Can I combine roof insulation with a heat pump?', a: `Yes, and the base amount for the roof insulation then doubles, if both are done within ${H.num(H.P.isde.aanvraag_maanden)} months. An insulated roof also helps the heat pump: the house holds its heat better. For houses up to 1992 Milieu Centraal names a well-insulated roof as one of the conditions for going all-electric.` },
    ],
  },
});
