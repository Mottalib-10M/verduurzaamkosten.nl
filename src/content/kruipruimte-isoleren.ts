import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd } from './_gemeen';

const B = (H: Helpers) => H.P.isde.isolatie.bodem;
const vergelijk = (H: Helpers) => {
  const d = H.lang === 'nl'; const v = H.P.mc.vloer.hoek, b = H.P.mc.bodem_hoek;
  return H.table(
    d ? ['Hoekwoning, ' + H.num(H.P.mc.vloer_hoek_m2) + ' m²', 'Kosten', 'Subsidie', 'Gas minder', 'Per jaar'] : ['End-of-terrace, ' + H.num(H.P.mc.vloer_hoek_m2) + ' m²', 'Cost', 'Grant', 'Less gas', 'Per year'],
    [[d ? 'Vloerisolatie (isolatiewaarde Rd 3,5)' : 'Floor insulation (insulation value Rd 3.5)', H.eur(v[0]), H.eur(v[1]), `${H.num(v[2])} m³`, H.eur(v[3])],
     [d ? 'Bodemisolatie (isolatiewaarde Rd 3,5)' : 'Ground insulation (insulation value Rd 3.5)', H.eur(b[0]), H.eur(b[1]), `${H.num(b[2])} m³`, H.eur(b[3])]],
    `Milieu Centraal, ${mcd(H, 'mc_bodem')}`,
    ['l', 'r', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'kruipruimte-isoleren',
  group: 'isolatie',
  order: 14,
  mini: 'kruip',
  miniHref: 'vloerisolatie',
  tool: 'mini',
  related: ['vloerisolatie', 'isolatie', 'isde-subsidie', 'spouwmuurisolatie'],
  sources: ['mc_bodem', 'mc_vloer', 'isde_iso'],
  nl: {
    slug: 'kruipruimte-isoleren',
    nav: 'Kruipruimte isoleren',
    card: 'Vloer of bodem: wat past bij de hoogte van uw kruipruimte.',
    title: 'Kruipruimte isoleren 2026: vloer of bodem, en de ISDE',
    description: 'Kruipruimte isoleren: vloer of bodem volgens de hoogte onder de balken, met de ISDE voor elk, de besparing en waarom u maar één van de twee vergoed krijgt.',
    h1: 'Kruipruimte isoleren: vloer of bodem?',
    intro: 'Kruipruimte isoleren hangt af van de hoogte. Vul de hoogte onder de balken en het vloeroppervlak in. U ziet wat waarschijnlijk past, wat de ISDE-subsidie voor vloer en voor bodem oplevert en hoeveel gas elk bespaart.',
    resume: (H) => `In een kruipruimte zijn twee manieren om te isoleren. Bij vloerisolatie komt het materiaal tegen de onderkant van de vloer; daarvoor moet iemand in de kruipruimte kunnen werken. Milieu Centraal hanteert als vuistregel minstens ${H.num(H.P.mc.kruipruimte_min_cm)} cm onder de balken. Bij bodemisolatie komt een laag materiaal op de bodem van de kruipruimte, vaak ingespoten met een slang: EPS-parels, isolatiechips of PUR-schuim. Dat kan ook in een lagere kruipruimte. Bodemisolatie bespaart altijd minder dan vloerisolatie, omdat er een koude luchtlaag tussen het materiaal en de vloer blijft. Milieu Centraal noemt voor een hoekwoning met ${H.num(H.P.mc.vloer_hoek_m2)} m² vloer ${H.num(H.P.mc.vloer.hoek[2])} m³ gas minder met vloerisolatie en ${H.num(H.P.mc.bodem_hoek[2])} m³ met bodemisolatie. De ISDE is ook lager: ${H.eur(H.P.isde.isolatie.vloer.per_m2, 2)} per m² voor de vloer, ${H.eur(B(H).per_m2, 2)} per m² voor de bodem, beide voor ${H.num(B(H).min)} tot ${H.num(B(H).max)} m². Isoleert u vloer en bodem boven elkaar, dan krijgt u voor maar één van de twee subsidie.`,
    body: (H) => `<h2>Kosten en besparing naast elkaar</h2>
${vergelijk(H)}
<p>Bron: ${H.src('mc_bodem', 'Milieu Centraal, bodemisolatie')}. De subsidiebedragen in deze tabel zijn die van Milieu Centraal voor de voorbeeldwoning; de rekenhulp rekent de ISDE voor uw eigen m² met de bedragen van RVO (${H.src('isde_iso')}).</p>
<h2>De kruipruimte volledig vullen</h2>
<p>Bij een kruipruimte tussen twintig en ${H.num(H.P.mc.kruipruimte_min_cm)} cm kan het bedrijf de hele ruimte tot tegen de vloer vullen. Dat komt volgens Milieu Centraal bijna overeen met vloerisolatie. Er mogen dan geen leidingen lopen die later bereikbaar moeten zijn, en het is een relatief nieuwe methode: laat een isolatiebedrijf de kruipruimte ter plaatse bekijken. Bij een nog lagere kruipruimte is er kans op vochtproblemen.</p>
<h2>Vocht</h2>
<p>Een natte kruipruimte maakt de vloer koud en het huis vochtig. Bodemisolatie houdt volgens Milieu Centraal ook vocht tegen. Staat er water in de kruipruimte, los dat dan eerst op met de installateur.</p>`,
    faqs: (H) => [
      { q: 'Hoe meet ik de hoogte van mijn kruipruimte?', a: `Open het kruipluik, meestal in de gang of onder de trap, en meet van de bodem tot de onderkant van de balken, niet tot de vloer. Meet op een paar plekken: de bodem is zelden vlak. Kom niet verder dan het luik als u twijfelt over de veiligheid.` },
      { q: 'Kan ik vloer en bodem allebei laten isoleren voor meer subsidie?', a: `Wel laten isoleren, niet allebei vergoed krijgen. RVO geeft voor vloer en bodem die direct boven elkaar liggen maar voor één van de twee ISDE. Een tweede maatregel elders, zoals de spouw of het dak, verdubbelt wel het basisbedrag van de vloer of de bodem.` },
      { q: 'Wat kost bodemisolatie tegenover vloerisolatie?', a: `Voor een hoekwoning met ${H.num(H.P.mc.vloer_hoek_m2)} m² noemt Milieu Centraal ${H.eur(H.P.mc.bodem_hoek[0])} voor de bodem en ${H.eur(H.P.mc.vloer.hoek[0])} voor de vloer. Bodemisolatie is goedkoper, maar bespaart ook minder: ${H.eur(H.P.mc.bodem_hoek[3])} tegen ${H.eur(H.P.mc.vloer.hoek[3])} per jaar bij ${H.eur(H.P.mc.gasprijs, 2)} per m³. Tel de subsidie mee voordat u kiest.` },
      { q: 'Moet er een gat in de gevel?', a: `Soms. Is de kruipruimte via het luik niet goed te bereiken, dan maakt het bedrijf een opening in de gevel om het materiaal met een slang binnen te brengen. Milieu Centraal noemt dat vooral als er geen luik is. De opening wordt daarna weer dichtgemaakt.` },
    ],
  },
  en: {
    slug: 'crawl-space-insulation',
    nav: 'Crawl space',
    card: 'Floor or ground: what fits the height of your crawl space.',
    title: 'Crawl space insulation 2026: Dutch floor or ground, ISDE',
    description: 'Crawl space insulation in the Netherlands: floor or ground, by the height below the joists, with the ISDE grant for each and why only one of the two is paid.',
    h1: 'Crawl space insulation: the floor or the ground?',
    intro: 'Crawl space insulation depends on the height. Enter the height below the joists and the floor area. You see what probably fits, the ISDE grant for floor and for ground, and how much gas each saves.',
    resume: (H) => `A crawl space (kruipruimte) can be insulated in two ways. Floor insulation goes against the underside of the floor, so someone must be able to work in the crawl space. Milieu Centraal, the Dutch government-funded energy advice centre, uses a rule of thumb of at least ${H.num(H.P.mc.kruipruimte_min_cm)} cm below the joists. Ground insulation puts a layer of material on the floor of the crawl space, often blown in through a hose: EPS beads, insulation chips or PUR foam. That also works in a lower crawl space. Ground insulation always saves less than floor insulation, because a cold layer of air stays between the material and the floor. For an end-of-terrace house with ${H.num(H.P.mc.vloer_hoek_m2)} m² of floor Milieu Centraal gives ${H.num(H.P.mc.vloer.hoek[2])} m³ less gas with floor insulation and ${H.num(H.P.mc.bodem_hoek[2])} m³ with ground insulation. The ISDE grant is lower too: ${H.eur(H.P.isde.isolatie.vloer.per_m2, 2)} per m² for the floor, ${H.eur(B(H).per_m2, 2)} per m² for the ground, both for ${H.num(B(H).min)} to ${H.num(B(H).max)} m². Insulate floor and ground stacked above each other and only one of the two gets a grant.`,
    body: (H) => `<h2>Crawl space insulation: cost and saving side by side</h2>
${vergelijk(H)}
<p>Source: ${H.src('mc_bodem', 'Milieu Centraal, ground insulation')}. The grant figures in this table are Milieu Centraal’s for the example house; the calculator works out the ISDE for your own m² with RVO’s rates (${H.src('isde_iso')}).</p>
<h2>Filling the crawl space completely</h2>
<p>With a crawl space between twenty and ${H.num(H.P.mc.kruipruimte_min_cm)} cm the company can fill the whole space up to the floor. Milieu Centraal says that comes close to floor insulation. There must be no pipes that need to stay reachable, and it is a fairly new method: have an insulation company look at the crawl space on site. A lower crawl space risks damp problems.</p>
<h2>Damp</h2>
<p>A wet crawl space makes the floor cold and the house damp. Ground insulation also holds back moisture, Milieu Centraal says. If there is standing water in the crawl space, solve that first with the installer.</p>`,
    faqs: (H) => [
      { q: 'How do I measure my crawl space?', a: `Open the hatch, usually in the hall or under the stairs, and measure from the ground to the underside of the joists, not to the floor. Measure in a few places: the ground is rarely level. Do not go further than the hatch if you are unsure it is safe.` },
      { q: 'Can I insulate both floor and ground for more grant?', a: `You can insulate both, but only one is paid. RVO gives ISDE for only one of floor and ground directly above each other. A second measure elsewhere, such as the cavity wall or the roof, does double the base amount for the floor or the ground.` },
      { q: 'What does ground insulation cost compared with floor insulation?', a: `For an end-of-terrace house with ${H.num(H.P.mc.vloer_hoek_m2)} m², Milieu Centraal gives ${H.eur(H.P.mc.bodem_hoek[0])} for the ground and ${H.eur(H.P.mc.vloer.hoek[0])} for the floor. Ground insulation is cheaper but saves less too: ${H.eur(H.P.mc.bodem_hoek[3])} against ${H.eur(H.P.mc.vloer.hoek[3])} a year at ${H.eur(H.P.mc.gasprijs, 2)} per m³. Count the grant in before you choose.` },
      { q: 'Does the company need to make a hole in the wall?', a: `Sometimes. If the crawl space is hard to reach through the hatch, the company makes an opening in the facade to bring the material in through a hose. Milieu Centraal mentions this mainly where there is no hatch. The opening is closed again afterwards.` },
    ],
  },
});
