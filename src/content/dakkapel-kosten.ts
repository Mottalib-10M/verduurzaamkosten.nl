import { defineGuide, type Helpers } from '../lib/guide-types';

const alg = (H: Helpers) => H.pct(H.P.btw.algemeen, 0);
const laag = (H: Helpers) => H.pct(H.P.btw.laag, 0);

export default defineGuide({
  id: 'dakkapel-kosten',
  group: 'verbouw',
  order: 21,
  mini: 'dakkapelkosten',
  miniHref: 'dakkapel',
  tool: 'mini',
  related: ['dakkapel', 'dakisolatie', 'isde-subsidie', 'isolatie'],
  sources: ['btw_tarieven', 'btw_isolatie', 'iplo_dakkapel', 'isde_iso'],
  nl: {
    slug: 'dakkapel-kosten',
    nav: 'Kosten dakkapel',
    card: 'Offerte, leges en btw bij elkaar, zonder verzonnen prijzen.',
    title: 'Dakkapel kosten 2026: offerte, leges en btw bij elkaar',
    description: 'Dakkapel kosten: tel uw offerte, de leges van uw gemeente en andere posten bij elkaar, zie de btw erin en waarom er geen ISDE is voor de nieuwe oppervlakte.',
    h1: 'Dakkapel: wat kost hij u alles bij elkaar?',
    intro: 'Dakkapel kosten op een rij. Vul de prijs uit uw offerte in, en de leges als u een vergunning nodig heeft. U ziet het totaal, de btw die erin zit en wat er niet aan subsidie bij komt.',
    resume: (H) => `Er is geen officiële prijslijst voor dakkapellen, en Milieu Centraal publiceert geen gemiddelde. Wat een dakkapel kost, hangt af van breedte, materiaal, afwerking, kozijnen en de staat van het dak. Daarom rekent deze pagina met de prijs uit uw eigen offerte, niet met een verzonnen bedrag per meter. Bij die prijs komen soms nog posten: leges als u een omgevingsvergunning nodig heeft, een constructeur als de kap moet worden aangepast, of een steiger. De leges bepaalt uw gemeente in haar legesverordening; wij noemen er geen bedrag voor. In de prijs van de offerte zit btw: voor de dakkapel zelf het algemene tarief van ${alg(H)}. Het lage tarief van ${laag(H)} geldt volgens de Belastingdienst voor de arbeid bij het aanbrengen van isolatie aan daken van woningen ouder dan ${H.num(H.P.btw.woning_min_jaren)} jaar; voor een nieuwe dakkapel als uitbreiding is dat niet vanzelfsprekend. Een nieuwe dakkapel krijgt geen ISDE: RVO sluit isolatie van toegevoegde oppervlakte, zoals een nieuwe dakkapel, uit. Of u een vergunning nodig heeft, toetst u eerst.`,
    body: (H) => `<h2>Wat er in het totaal zit</h2>
<p>De rekenhulp telt drie dingen op: de prijs uit uw offerte inclusief btw, de leges als u een vergunning nodig heeft, en andere posten die u zelf invult. Daarna rekent hij uit hoeveel btw er in de offerte zit bij het tarief van ${alg(H)} (${H.src('btw_tarieven', 'Belastingdienst, btw-tarieven')}).</p>
<h2>Vergunning eerst</h2>
<p>Valt uw ontwerp binnen de maten voor vergunningvrij bouwen, dan betaalt u geen leges. Toets het op ${H.a('dakkapel', 'dakkapel zonder vergunning')}. Een paar centimeter hoger of dichter bij de nok kan het verschil maken tussen vergunningvrij en een aanvraag (${H.src('iplo_dakkapel', 'IPLO')}).</p>
<h2>Btw en isolatie</h2>
<p>De ${H.src('btw_isolatie', 'Belastingdienst')} noemt het lage tarief voor “de arbeidskosten voor het aanbrengen van het isolatiemateriaal aan vloeren, muren en daken” van woningen ouder dan ${H.num(H.P.btw.woning_min_jaren)} jaar. Isoleert de aannemer tegelijk het bestaande dak, dan kan dat deel van de arbeid onder ${laag(H)} vallen, mits apart op de factuur. Vraag ernaar bij de offerte.</p>
<h2>Geen ISDE voor de dakkapel</h2>
<p>RVO sluit uitbreidingen uit van de ISDE voor isolatie, en noemt daarbij uitdrukkelijk een nieuwe dakkapel (${H.src('isde_iso')}). Het bestaande dak eromheen krijgt wel subsidie als u het laat isoleren: ${H.eur(H.P.isde.isolatie.dak.per_m2, 2)} per m², vanaf ${H.num(H.P.isde.isolatie.dak.min)} m², met een Rd-waarde van minstens ${H.num(H.P.isde.isolatie.dak.rd, 1)}.</p>`,
    faqs: (H) => [
      { q: 'Waarom geeft deze pagina geen prijs per meter?', a: `Omdat er geen betrouwbare officiële bron voor is. Prijzen per meter op websites van leveranciers verschillen sterk en zeggen weinig over uw dak. Vraag twee of drie offertes met dezelfde maten en afwerking, en vergelijk ze hier inclusief leges en andere posten.` },
      { q: 'Waar vind ik de leges van mijn gemeente?', a: `In de legesverordening van uw gemeente, te vinden op overheid.nl of de website van de gemeente. Veel gemeenten hebben ook een rekenhulp voor leges. Vaak hangt het bedrag af van de bouwkosten in uw aanvraag; houd daar rekening mee als u de offerte invult.` },
      { q: 'Kan ik de isolatie van de dakkapel toch laten meetellen voor de ISDE?', a: `Nee. RVO noemt een nieuwe dakkapel uitdrukkelijk als uitbreiding zonder ISDE. Wat wel kan: het bestaande dakvlak eromheen laten isoleren en daarvoor ISDE aanvragen, met het dubbele basisbedrag als u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden nog een maatregel uitvoert, zoals de spouwmuur of de vloer.` },
      { q: 'Hoe vergelijk ik twee offertes voor een dakkapel?', a: `Leg ze naast elkaar op breedte, hoogte, materiaal van de wanden, soort glas en kozijnen, afwerking binnen en wie de vergunning aanvraagt. Vraag of steiger, afvoer van afval en het aanpassen van de kap erin zitten. Vul de rest in bij andere posten, zodat u totalen vergelijkt.` },
    ],
  },
  en: {
    slug: 'dormer-cost',
    nav: 'Dormer cost',
    card: 'Quote, fees and VAT together, with no made-up prices.',
    title: 'Dormer cost 2026: Dutch dakkapel quote, permit fee and VAT',
    description: 'Dormer cost in the Netherlands: add up your quote, your council’s permit fee and other items, see the VAT inside, and why no ISDE grant covers the new area.',
    h1: 'Dormer cost: what does a dormer cost you in total?',
    intro: 'Your dormer cost in one place. Enter the price in your quote, and the fee if you need a permit. You see the total, the VAT inside it and the grant that does not apply.',
    resume: (H) => `There is no official price list for dormers (dakkapellen), and Milieu Centraal, the government-funded energy advice centre, publishes no average. What a dormer costs depends on width, material, finish, window frames and the state of the roof. So this page works with the price in your own quote, not with a made-up amount per metre. Other items sometimes come on top: the council fee (leges) if you need a planning permit, a structural engineer if the roof frame must be altered, or scaffolding. Your council sets the fee in its fee bylaw; we give no amount for it. The quote price includes VAT: the standard rate of ${alg(H)} for the dormer itself. The reduced rate of ${laag(H)} covers, according to the Dutch Tax Administration, labour for fitting insulation to roofs of homes over ${H.num(H.P.btw.woning_min_jaren)} years old; for a new dormer as an extension that is not a given. A new dormer gets no ISDE grant: RVO excludes insulating added area, such as a new dormer. Check first whether you need a permit.`,
    body: (H) => `<h2>What goes into the dormer cost</h2>
<p>The calculator adds three things: the price in your quote including VAT, the fee if you need a permit, and other items you enter. It then works out how much VAT the quote contains at the ${alg(H)} rate (${H.src('btw_tarieven', 'Dutch Tax Administration, VAT rates')}).</p>
<h2>Permit first</h2>
<p>If your design fits the limits for permit-free building, you pay no fee. Check it on ${H.a('dakkapel', 'dormer without a permit')}. A few centimetres taller or closer to the ridge can make the difference between permit-free and an application (${H.src('iplo_dakkapel', 'IPLO')}).</p>
<h2>VAT and insulation</h2>
<p>The ${H.src('btw_isolatie', 'Dutch Tax Administration')} applies the reduced rate to the labour for fitting insulation material to floors, walls and roofs of homes over ${H.num(H.P.btw.woning_min_jaren)} years old. If the contractor also insulates the existing roof, that part of the labour can fall under ${laag(H)}, provided it is shown separately on the invoice. Ask about it when you get the quote.</p>
<h2>No ISDE for the dormer</h2>
<p>RVO excludes extensions from the ISDE insulation grant and names a new dormer explicitly (${H.src('isde_iso')}). The existing roof around it does get a grant if you have it insulated: ${H.eur(H.P.isde.isolatie.dak.per_m2, 2)} per m², from ${H.num(H.P.isde.isolatie.dak.min)} m², with an Rd value of at least ${H.num(H.P.isde.isolatie.dak.rd, 1)}.</p>`,
    faqs: (H) => [
      { q: 'Why does this page give no price per metre?', a: `Because there is no reliable official source for one. Per-metre prices on supplier websites vary widely and say little about your own roof and finish. Get two or three quotes with the same sizes and finish, and compare them here including fees and other items.` },
      { q: 'Where do I find my council’s permit fee?', a: `In your council’s fee bylaw (legesverordening), on overheid.nl or the council website. Many councils also offer a fee calculator on their website. The amount often depends on the building cost in your application; keep that in mind when you enter the quote.` },
      { q: 'Can the dormer’s insulation still count for ISDE?', a: `No. RVO names a new dormer explicitly as an extension without ISDE. What you can do: have the existing roof slope insulated and apply for ISDE on that, with double the base amount if you carry out another measure within ${H.num(H.P.isde.aanvraag_maanden)} months.` },
      { q: 'How do I compare two dormer quotes?', a: `Line them up on width, height, wall material, type of glass and frames, interior finish and who applies for the permit. Ask whether scaffolding, waste removal and altering the roof frame are included. Enter the rest under other items, so you compare totals.` },
    ],
  },
});
