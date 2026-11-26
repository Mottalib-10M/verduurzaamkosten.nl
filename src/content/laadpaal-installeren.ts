import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd } from './_gemeen';

const L = (H: Helpers) => H.P.mc.laadpaal;
const band = (H: Helpers) => `${H.eur(L(H).min)} ${H.lang === 'nl' ? 'tot' : 'to'} ${H.eur(L(H).max)}`;

export default defineGuide({
  id: 'laadpaal-installeren',
  group: 'verbouw',
  order: 23,
  mini: 'laadinstall',
  miniHref: 'laadpaal-thuis',
  tool: 'mini',
  related: ['laadpaal-thuis', 'energielabel-aanvragen', 'dakkapel-kosten', 'isde-subsidie'],
  sources: ['mc_laden', 'btw_tarieven'],
  nl: {
    slug: 'laadpaal-installeren',
    nav: 'Laadpaal installeren',
    card: 'Uw offerte naast de bandbreedte van Milieu Centraal.',
    title: 'Laadpaal installeren 2026: kosten met meterkast en btw',
    description: 'Laadpaal installeren: zet uw offerte naast de bandbreedte van Milieu Centraal, tel een verzwaring door de netbeheerder en graafwerk erbij, en zie de btw.',
    h1: 'Laadpaal installeren: wat kost het u, alles bij elkaar?',
    intro: 'Laadpaal installeren, alles bij elkaar. Vul de prijs uit de offerte van uw installateur in, en de verzwaring als uw netbeheerder die moet doen. U ziet het totaal, de btw en waar uw prijs ligt tegenover Milieu Centraal.',
    resume: (H) => `Een laadpaal of wandlader thuis laten plaatsen kost volgens Milieu Centraal zo’n ${band(H)}. Dat is inclusief de laadpaal, de installatie en het aanpassen van de meterkast. De kosten vallen vaak lager uit als de laadpaal dicht bij de meterkast komt; ligt de parkeerplek verder weg, dan komen er meters kabel en soms graafwerk bij. Heeft u geen 3-fasen-aansluiting en wilt u sneller laden, dan kan de netbeheerder de aansluiting verzwaren. Die kosten staan los van de installateur en hangen af van de kabels die nodig zijn; wij noemen er geen bedrag voor, u vult de offerte van uw netbeheerder in. In de prijs van de installateur zit het algemene btw-tarief van ${H.pct(H.P.btw.algemeen, 0)}. Een laadpaal valt niet onder de ISDE, die subsidie is er voor warmtepompen, zonneboilers, isolatie en aansluitingen op een warmtenet. De laadpaal komt op een aparte groep in de meterkast met een eigen zekering, geplaatst door een goedgekeurde installateur, zodat de stoppen niet doorslaan.`,
    body: (H) => `<h2>Wat er bij laadpaal installeren in ${band(H)} zit</h2>
<p>Milieu Centraal noemt de laadpaal of wandlader zelf, de installatie en het aanpassen van de meterkast (${H.src('mc_laden', 'Milieu Centraal, opladen van een elektrische auto')}, ${mcd(H, 'mc_laden')}). De rekenhulp vergelijkt uw offerte met die bandbreedte. Valt hij erboven, vraag dan wat er extra in zit: een langere kabel, graafwerk, een tussenmeter of load balancing.</p>
<h2>Verzwaren</h2>
<p>Liggen de kabels voor een zwaardere aansluiting al tot in huis, dan zijn de kosten volgens Milieu Centraal lager dan wanneer ze nog tot de meterkast moeten worden aangelegd. De netbeheerder geeft de prijs. Eerst nagaan of het nodig is: op een 1-fase-aansluiting laadt u met ${H.num(L(H).kw_1x25, 1)} kW, wat voor veel dagritten genoeg is. Reken het na op ${H.a('laadpaal-thuis', 'laadpaal thuis')}.</p>
<h2>Btw</h2>
<p>Op een laadpaal en de installatie ervan staat het algemene tarief van ${H.pct(H.P.btw.algemeen, 0)} (${H.src('btw_tarieven', 'Belastingdienst, btw-tarieven')}). De rekenhulp laat zien hoeveel btw in uw offerte zit, zodat u offertes met en zonder btw eerlijk kunt vergelijken.</p>`,
    faqs: (H) => [
      { q: 'Mag ik zelf een laadpaal installeren?', a: `Milieu Centraal raadt aan het laadpunt te laten installeren door een goedgekeurde installateur, omdat laadpaal en laadbox aan strenge veiligheidseisen moeten voldoen. De laadpaal komt op een aparte groep met een eigen zekering. Een fout in de meterkast kan brand veroorzaken; dit is geen klus voor een zaterdag.` },
      { q: 'Kan ik een laadpaal plaatsen als ik in een appartement woon?', a: `Vaak wel, maar met toestemming van de vereniging van eigenaars als de paal op gemeenschappelijke grond of aan het gemeenschappelijke net komt. Milieu Centraal verwijst naar een brochure over laadvoorzieningen binnen de VvE, met een hulpmiddel over de regels van de wet. Begin daar.` },
      { q: 'Wat als mijn offerte veel lager is dan de bandbreedte?', a: `Dan kan de laadpaal dicht bij de meterkast komen, of zit er minder in de offerte dan u denkt. Vraag na of het aanpassen van de meterkast, de aparte groep en de oplevering zijn inbegrepen. Een losse laadpaal zonder installatie is goedkoper, maar niet vergelijkbaar.` },
      { q: 'Is er subsidie voor een laadpaal of een elektrische auto?', a: `De ISDE dekt geen laadpaal. De subsidie voor de aankoop van nieuwe en gebruikte elektrische auto’s is volgens Milieu Centraal eind 2024 afgeschaft. Er zijn nog wel andere financiële voordelen voor elektrisch rijden; die vallen buiten deze rekenhulp, die alleen de installatie optelt.` },
    ],
  },
  en: {
    slug: 'ev-charger-installation',
    nav: 'Charger installation',
    card: 'Your quote next to Milieu Centraal’s range.',
    title: 'EV charger installation 2026: Dutch cost with grid upgrade',
    description: 'EV charger installation in the Netherlands: set your quote against Milieu Centraal’s range, add a grid upgrade and any digging, and see the VAT in the price.',
    h1: 'EV charger installation: what does it cost you in total?',
    intro: 'EV charger installation, all costs together. Enter the price in your installer’s quote, and the upgrade if your grid operator must do one. You see the total, the VAT and where your price sits against Milieu Centraal’s range.',
    resume: (H) => `Having a charge point or wallbox fitted at home costs about ${band(H)}, according to Milieu Centraal, the Dutch government-funded energy advice centre. That includes the charger, the installation and adapting the meter cupboard. Costs often come out lower if the charger goes close to the meter cupboard; if the parking spot is further away, metres of cable and sometimes digging are added. If you have no three-phase connection and want to charge faster, the grid operator can upgrade it. That cost is separate from the installer and depends on the cables needed; we give no amount, you enter your grid operator’s quote. The installer’s price includes the standard VAT rate of ${H.pct(H.P.btw.algemeen, 0)}. A charger is not covered by the ISDE grant, which is for heat pumps, solar water heaters, insulation and district heating connections. The charger goes on a separate circuit in the meter cupboard with its own fuse, fitted by an approved installer, so the fuses do not trip.`,
    body: (H) => `<h2>What EV charger installation includes for ${band(H)}</h2>
<p>Milieu Centraal names the charger or wallbox itself, the installation and adapting the meter cupboard (${H.src('mc_laden', 'Milieu Centraal, charging an electric car')}, ${mcd(H, 'mc_laden')}). The calculator compares your quote with that range. If it is above, ask what extra is in it: a longer cable, digging, a sub-meter or load balancing.</p>
<h2>Upgrading the connection</h2>
<p>If the cables for a heavier connection already run into the house, costs are lower than if they still have to be laid to the meter cupboard, Milieu Centraal says. The grid operator gives the price. Check first whether you need it: on a single-phase connection you charge at ${H.num(L(H).kw_1x25, 1)} kW, which is enough for many daily trips. Work it out on ${H.a('laadpaal-thuis', 'home EV charger')}.</p>
<h2>VAT</h2>
<p>A charger and its installation carry the standard rate of ${H.pct(H.P.btw.algemeen, 0)} (${H.src('btw_tarieven', 'Dutch Tax Administration, VAT rates')}). The calculator shows how much VAT your quote contains, so you can compare quotes with and without VAT fairly.</p>`,
    faqs: (H) => [
      { q: 'Can I install a charger myself?', a: `Milieu Centraal advises having the charge point fitted by an approved installer, because chargers and wallboxes must meet strict safety requirements. The charger goes on a separate circuit with its own fuse. A mistake in the meter cupboard can cause a fire; this is not a weekend job.` },
      { q: 'Can I fit a charger if I live in a flat?', a: `Often yes, but with consent from the owners’ association (VvE) if the charger goes on shared ground or the shared supply. Milieu Centraal points to a brochure on charging within an owners’ association, with a tool on the legal rules. Start there.` },
      { q: 'What if my quote is far below the range?', a: `Then the charger may go close to the meter cupboard, or the quote holds less than you think. Ask whether adapting the meter cupboard, the separate circuit and commissioning are included. A charger without installation is cheaper but not comparable.` },
      { q: 'Is there a grant for a charger or an electric car?', a: `The ISDE grant does not cover chargers. The grant for buying new and used electric cars was abolished at the end of 2024, Milieu Centraal says. Other financial advantages for electric driving remain; they fall outside this calculator, which only adds up the installation.` },
    ],
  },
});
