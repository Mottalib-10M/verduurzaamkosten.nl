import { defineGuide, type Helpers } from '../lib/guide-types';

const D = (H: Helpers) => H.P.dakkapel;
const m = (H: Helpers, x: number, dec = 1) => `${H.num(x, dec)} m`;

export default defineGuide({
  id: 'dakkapel',
  group: 'verbouw',
  order: 20,
  mini: 'dakkapel',
  miniHref: 'dakkapel-kosten',
  tool: 'mini',
  related: ['dakkapel-kosten', 'dakisolatie', 'isolatie', 'energielabel-aanvragen'],
  sources: ['iplo_dakkapel'],
  nl: {
    slug: 'dakkapel',
    nav: 'Dakkapel zonder vergunning',
    card: 'De maten en uitzonderingen van het Bbl, per dakvlak.',
    title: 'Dakkapel zonder vergunning 2026: de regels per dakvlak',
    description: 'Dakkapel zonder vergunning: de maten uit het Bbl per dakvlak, de uitzonderingen voor monumenten en beschermde gezichten, en wanneer u een vergunning aanvraagt.',
    h1: 'Dakkapel: mag hij zonder omgevingsvergunning?',
    intro: 'Dakkapel zonder vergunning of niet? Kies het dakvlak en vul de maten van uw ontwerp in. De rekenhulp toetst ze aan de regels voor vergunningvrij bouwen en noemt wat een vergunning nodig maakt.',
    resume: (H) => `Een dakkapel op het achterdakvlak, of op een zijdakvlak dat niet naar de straat of ander openbaar gebied ligt, mag zonder omgevingsvergunning als hij aan alle maten voldoet. Dat staat in artikel 2.29 van het Besluit bouwwerken leefomgeving (Bbl), zoals IPLO het uitlegt. De dakkapel heeft een plat dak. Hij is niet hoger dan ${m(H, D(H).max_hoogte, 2)}, gemeten vanaf de voet. De onderkant zit meer dan ${m(H, D(H).onder_min)} en minder dan ${m(H, D(H).onder_max, 0)} boven de dakvoet. De bovenkant zit meer dan ${m(H, D(H).nok_min)} onder de nok, en de zijkanten meer dan ${m(H, D(H).zij_min)} van de zijkanten van het dakvlak. Bij een monument, ook een gemeentelijk of voorbeschermd monument, is altijd een vergunning nodig. In een rijksbeschermd stads- of dorpsgezicht geldt de vrijstelling alleen voor een achterdakvlak dat niet naar openbaar toegankelijk gebied is gekeerd. Op het voordakvlak geldt de bruidsschat van het omgevingsplan: vergunningvrij met dezelfde maten, maar alleen op een plek zonder welstandseisen. Het technische deel, zoals constructie en brandveiligheid, is altijd vergunningvrij, maar moet wel aan de bouwregels voldoen.`,
    body: (H) => `<h2>Wat de toets voor een dakkapel zonder vergunning nagaat</h2>
<p>De rekenhulp volgt de uitleg van ${H.src('iplo_dakkapel', 'IPLO over de dakkapel')}: eerst het dakvlak, dan de maten, dan de uitzonderingen. Elke maat die niet klopt, staat in het resultaat. De toets gaat over het bouwen in de fysieke leefomgeving (het “ruimtelijke” deel); het omgevingsplan van uw gemeente kan voor het voordakvlak afwijken van de bruidsschat. Kijk daarom ook in het Omgevingsloket.</p>
<h2>Melden of niet?</h2>
<p>Voor een vergunningvrije dakkapel hoeft u niets aan te vragen. Vergunningvrij is niet regelvrij: de dakkapel moet aan alle maten blijven voldoen, en aan de bouwtechnische regels. Bewaar uw tekening met de maten, zodat u later kunt laten zien dat hij binnen de regels valt, bijvoorbeeld bij verkoop van het huis.</p>
<h2>ISDE en de dakkapel</h2>
<p>Een nieuwe dakkapel krijgt geen ISDE voor de isolatie van de nieuwe oppervlakte: RVO sluit uitbreidingen uit. Het bestaande dak eromheen telt wel; zie ${H.a('dakisolatie', 'dakisolatie')}.</p>`,
    faqs: (H) => [
      { q: 'Hoe meet ik de hoogte van een dakkapel?', a: `Vanaf de voet van de dakkapel, waar hij uit het dakvlak komt, tot het hoogste punt van het platte dak. Voor vergunningvrij bouwen mag dat niet meer zijn dan ${m(H, D(H).max_hoogte, 2)}. Meet tot de bovenkant van de afwerking, dus inclusief dakrand en boeidelen. Vraag uw leverancier om een tekening met alle maten.` },
      { q: 'Mag een dakkapel met een schuin of puntdak vergunningvrij?', a: `Nee. Voor vergunningvrij bouwen moet de dakkapel een plat dak hebben. Een dakkapel met een zadeldak of een schuin dak vraagt een omgevingsvergunning, ook op het achterdakvlak. De gemeente toetst de aanvraag dan aan het omgevingsplan en aan de welstandseisen die op die plek gelden.` },
      { q: 'Mijn huis staat in een beschermd dorpsgezicht: wat dan?', a: `In een rijksbeschermd stads- of dorpsgezicht is een dakkapel alleen vergunningvrij op een achterdakvlak dat niet naar openbaar toegankelijk gebied is gekeerd, en alleen als hij aan alle maten voldoet. Op een zijdakvlak, of op een achterdakvlak aan de kant van een openbare weg of pad, heeft u een vergunning nodig. Bij een monument geldt dat voor elk dakvlak.` },
      { q: 'Wat kost een vergunning voor een dakkapel?', a: `Dat bepaalt uw gemeente in haar legesverordening, vaak berekend naar de bouwkosten. Wij noemen geen bedrag, omdat het per gemeente verschilt. Op de pagina over de kosten van een dakkapel telt u de leges op bij de prijs uit uw offerte.` },
    ],
  },
  en: {
    slug: 'dormer-permit',
    nav: 'Dormer without a permit',
    card: 'The size limits and exceptions in the rules, by roof slope.',
    title: 'Dormer without a permit 2026: Dutch dakkapel size rules',
    description: 'Dormer without a permit in the Netherlands: the size limits by roof slope, the exceptions for listed buildings and protected areas, and when to apply for one.',
    h1: 'Dormer: can it go up without a planning permit?',
    intro: 'Dormer without a permit or not? Choose the roof slope and enter the sizes in your design. The calculator checks them against the rules for permit-free building and names what makes a permit necessary.',
    resume: (H) => `A dormer (dakkapel) on the rear roof slope, or on a side slope that does not face the street or other public space, needs no planning permit if it meets every limit. That is in article 2.29 of the Dutch building rules decree (Besluit bouwwerken leefomgeving, Bbl), as explained by IPLO, the government’s planning information service. The dormer has a flat roof. It is no taller than ${m(H, D(H).max_hoogte, 2)}, measured from its base. Its bottom edge is more than ${m(H, D(H).onder_min)} and less than ${m(H, D(H).onder_max, 0)} above the eaves. Its top is more than ${m(H, D(H).nok_min)} below the ridge, and its sides more than ${m(H, D(H).zij_min)} from the sides of the roof slope. A listed building, including a municipal or provisionally listed one, always needs a permit. In a nationally protected townscape the exemption only covers a rear slope that does not face publicly accessible land. On the front slope the default rules of the local plan apply: permit-free with the same limits, but only where no design rules apply. The technical side, such as structure and fire safety, never needs a permit but must still meet the building regulations.`,
    body: (H) => `<h2>What the dormer without a permit check covers</h2>
<p>It follows ${H.src('iplo_dakkapel', 'IPLO’s explanation of dormers')}: first the roof slope, then the sizes, then the exceptions. Every size that does not fit shows up in the result. The check covers building in the physical environment (the planning side); your council’s local plan can depart from the default rules for the front slope. So also look in the national planning portal (Omgevingsloket).</p>
<h2>Notify or not?</h2>
<p>A permit-free dormer needs no application. Permit-free is not rule-free: the dormer must keep meeting every limit, and the technical building rules. Keep your drawing with the sizes, so you can show later that it is within the rules, for example when selling the house.</p>
<h2>ISDE and the dormer</h2>
<p>A new dormer gets no ISDE grant for insulating its new area: RVO excludes extensions. The existing roof around it does count; see ${H.a('dakisolatie', 'roof insulation')}.</p>`,
    faqs: (H) => [
      { q: 'How do I measure the height of a dormer?', a: `From the base of the dormer, where it comes out of the roof slope, to the highest point of its flat roof. To build without a permit that must be no more than ${m(H, D(H).max_hoogte, 2)}. Measure to the top of the finish, so including roof edge and fascia. Ask your supplier for a drawing with all the sizes.` },
      { q: 'Can a dormer with a pitched roof go up without a permit?', a: `No. A permit-free dormer must have a flat roof. A dormer with a gable or sloping roof needs a planning permit, even on the rear slope. The council then checks the application against the local plan and the design rules for that spot.` },
      { q: 'My house is in a protected townscape: what then?', a: `In a nationally protected townscape a dormer is only permit-free on a rear slope that does not face publicly accessible land, and only if it meets every limit. A side slope, or a rear slope facing a public road or path, needs a permit. For a listed building that applies to every slope, whatever the sizes.` },
      { q: 'What does a dormer permit cost?', a: `Your council sets that in its fee bylaw (legesverordening), often calculated from the building cost. We give no amount because it differs by council. On the dormer cost page you add the fee to the price in your quote and any other items.` },
    ],
  },
});
