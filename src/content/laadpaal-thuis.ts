import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd } from './_gemeen';

const L = (H: Helpers) => H.P.mc.laadpaal;
const ct = (H: Helpers, x: number) => H.eur(x, 2);
const dag = (H: Helpers, ac: '1x25' | '3x25') => H.M.laden(ac, L(H).kw_3x25, H.P.exemple.valeurs.km, H.M.kwhPer100MC());
const tabel = (H: Helpers) => {
  const d = H.lang === 'nl';
  return H.table(
    d ? ['Aansluiting', 'Laadvermogen', 'Kilometers per uur laden'] : ['Connection', 'Charging power', 'Kilometres per hour of charging'],
    [[d ? '1 fase, 1x25A' : 'Single phase, 1x25A', `${H.num(L(H).kw_1x25, 1)} kW`, `${H.num(L(H).km_per_uur_laag)} km`],
     [d ? '3 fasen, 3x25A' : 'Three phase, 3x25A', `${H.num(L(H).kw_3x25_laag, 1)} ${d ? 'of' : 'or'} ${H.num(L(H).kw_3x25)} kW`, `${d ? 'tot' : 'up to'} ${H.num(L(H).km_per_uur_hoog)} km`]],
    `Milieu Centraal, ${mcd(H, 'mc_laden')}`,
    ['l', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'laadpaal-thuis',
  group: 'verbouw',
  order: 22,
  mini: 'laden',
  miniHref: 'laadpaal-installeren',
  tool: 'mini',
  related: ['laadpaal-installeren', 'energielabel-aanvragen', 'warmtepomp', 'isolatie'],
  sources: ['mc_laden'],
  nl: {
    slug: 'laadpaal-thuis',
    nav: 'Laadpaal thuis',
    card: 'Laadvermogen en laadtijd volgens uw meterkast en auto.',
    title: 'Laadpaal thuis 2026: welk vermogen past bij uw meterkast',
    description: 'Laadpaal thuis: welk vermogen uw aansluiting toelaat, 1 of 3 fasen, hoe lang laden voor uw kilometers per dag duurt en wat thuis laden kost tegenover publiek.',
    h1: 'Laadpaal thuis: hoe snel laadt u met uw aansluiting?',
    intro: 'Hoe snel laadt een laadpaal thuis? Kies uw aansluiting en vul in hoeveel kilometer u per dag rijdt. U ziet het laadvermogen, de laadtijd voor één dag rijden en hoeveel kilometer elk uur laden oplevert.',
    resume: (H) => `Hoe snel u thuis laadt, hangt af van twee dingen: uw aansluiting in de meterkast en de boordlader van de auto. De traagste van de twee bepaalt de snelheid. Met een gewone 1-fase-aansluiting van 1x25A laadt u volgens Milieu Centraal met ${H.num(L(H).kw_1x25, 1)} kW, goed voor ongeveer ${H.num(L(H).km_per_uur_laag)} kilometer per uur. Met een 3-fasen-aansluiting van 3x25A kan een laadpaal van ${H.num(L(H).kw_3x25_laag, 1)} of ${H.num(L(H).kw_3x25)} kW, twee tot drie keer zo snel. <!--ex-->Voor de ${H.num(H.P.exemple.valeurs.km)} km per dag uit ons voorbeeld is dat ${H.num(dag(H, '1x25').uren, 1)} uur laden op 1 fase en ${H.num(dag(H, '3x25').uren, 1)} uur op 3 fasen.<!--/ex--> Thuis laden is het goedkoopst: u betaalt de stroomprijs van uw contract, volgens Milieu Centraal zo’n ${ct(H, L(H).stroom_contract)} per kWh, tegen gemiddeld ${ct(H, L(H).publiek)} bij een publieke laadpaal en ${ct(H, L(H).snel)} bij een snellader. Een laadpaal komt op een aparte groep met een eigen zekering, geplaatst door een goedgekeurde installateur.`,
    body: (H) => `<h2>Laadpaal thuis: aansluiting en laadvermogen</h2>
${tabel(H)}
<p>Bron: ${H.src('mc_laden', 'Milieu Centraal, opladen van een elektrische auto')}. Het verbruik dat de rekenhulp gebruikt, volgt uit dezelfde cijfers: ${H.num(L(H).kw_1x25, 1)} kW geeft ${H.num(L(H).km_per_uur_laag)} km per uur, dus ongeveer ${H.num(H.M.kwhPer100MC(), 1)} kWh per honderd kilometer. Verbruikt uw auto meer of minder, pas het aan.</p>
<h2>Geen 3 fasen?</h2>
<p>Dan kunt u de netbeheerder vragen de aansluiting te verzwaren. Wat dat kost, hangt volgens Milieu Centraal af van de kabels: liggen die al tot in huis, dan is het goedkoper dan wanneer ze nog tot de meterkast moeten worden aangelegd. Vraag de prijs aan uw netbeheerder en tel die op bij ${H.a('laadpaal-installeren', 'de kosten van de installatie')}.</p>
<h2>Load balancing</h2>
<p>Een laadpaal met load balancing past het laadvermogen aan het stroomverbruik in huis aan, zodat de hoofdzekering niet doorslaat als bijvoorbeeld een inductiekookplaat aanstaat. Milieu Centraal noemt dat niet verplicht maar wel aan te raden.</p>`,
    faqs: (H) => [
      { q: 'Kan ik ook via het stopcontact laden?', a: `Het kan, maar Milieu Centraal noemt voorwaarden: een stopcontact met randaarde en bedrading voor langdurig laden, op een aparte goed afgezekerde groep volgens ${L(H).norm}, een kabel met laadbeveiliger en nooit een verlengsnoer. Het gaat bovendien langzaam. Voor dagelijks laden is een laadpaal of wandlader veiliger.` },
      { q: 'Heeft een 11 kW-laadpaal zin als mijn auto langzamer laadt?', a: `Niet voor de snelheid: de boordlader van de auto bepaalt hoeveel vermogen hij opneemt. Laadt uw auto met ${H.num(L(H).kw_3x25_laag, 1)} kW, dan laadt hij ook aan een ${H.num(L(H).kw_3x25)} kW-paal met ${H.num(L(H).kw_3x25_laag, 1)} kW. Een snellere paal kan wel nuttig zijn voor een volgende auto.` },
      { q: 'Wat kost een jaar thuis laden?', a: `Dat hangt af van uw kilometers en uw contract. Bij ${ct(H, L(H).stroom_contract)} per kWh en ${H.num(H.M.kwhPer100MC(), 1)} kWh per honderd kilometer kost honderd kilometer rijden ongeveer ${ct(H, H.M.kwhPer100MC() * L(H).stroom_contract)}. Publiek laden kost bij de gemiddelde prijs van Milieu Centraal ongeveer het dubbele, snelladen bijna het drievoudige. Tel uw kilometers per jaar erbij en u heeft een jaarbedrag.` },
      { q: 'Wat is slim laden?', a: `Een laadopstelling die het laden laat afhangen van het stroomverbruik in huis, het aanbod van groene stroom of de prijs van elektriciteit. U stelt bijvoorbeeld in dat de auto laadt op momenten dat stroom goedkoper is. Vraag uw installateur welke laadpalen dat ondersteunen.` },
    ],
  },
  en: {
    slug: 'home-ev-charger',
    nav: 'Home EV charger',
    card: 'Charging power and time by your meter cupboard and car.',
    title: 'Home EV charger 2026: Dutch charging power and charging time',
    description: 'Home EV charger in the Netherlands: the power your connection allows, single or three phase, how long charging takes for your daily distance, home vs public.',
    h1: 'Home EV charger: how fast can you charge on your connection?',
    intro: 'How fast does a home EV charger charge? Choose your connection and enter how many kilometres you drive a day. You see the charging power, the charging time for one day’s driving and the range each hour adds.',
    resume: (H) => `How fast you charge at home depends on two things: your connection in the meter cupboard and the car’s on-board charger. The slower of the two sets the speed. With an ordinary single-phase 1x25A connection you charge at ${H.num(L(H).kw_1x25, 1)} kW, according to Milieu Centraal, the Dutch government-funded energy advice centre, good for about ${H.num(L(H).km_per_uur_laag)} kilometres per hour. With a three-phase 3x25A connection a ${H.num(L(H).kw_3x25_laag, 1)} or ${H.num(L(H).kw_3x25)} kW charger is possible, two to three times as fast. <!--ex-->For the ${H.num(H.P.exemple.valeurs.km)} km a day in our example that means ${H.num(dag(H, '1x25').uren, 1)} hours on single phase and ${H.num(dag(H, '3x25').uren, 1)} hours on three phase.<!--/ex--> Charging at home is cheapest: you pay your contract’s electricity price, about ${ct(H, L(H).stroom_contract)} per kWh according to Milieu Centraal, against an average of ${ct(H, L(H).publiek)} at a public charger and ${ct(H, L(H).snel)} at a fast charger. A charger goes on a separate circuit with its own fuse, fitted by an approved installer.`,
    body: (H) => `<h2>Home EV charger: connection and charging power</h2>
${tabel(H)}
<p>Source: ${H.src('mc_laden', 'Milieu Centraal, charging an electric car')}. The consumption the calculator uses follows from the same figures: ${H.num(L(H).kw_1x25, 1)} kW gives ${H.num(L(H).km_per_uur_laag)} km per hour, so about ${H.num(H.M.kwhPer100MC(), 1)} kWh per hundred kilometres. If your car uses more or less, change it.</p>
<h2>No three-phase connection?</h2>
<p>Then you can ask the grid operator to upgrade it. What that costs depends on the cables, Milieu Centraal says: if they already run into the house it is cheaper than if they still have to be laid to the meter cupboard. Ask your grid operator for the price and add it to ${H.a('laadpaal-installeren', 'the installation cost')}.</p>
<h2>Load balancing</h2>
<p>A charger with load balancing adjusts its power to the electricity use in the house, so the main fuse does not trip when, say, an induction hob is on. Milieu Centraal calls it not mandatory but advisable.</p>`,
    faqs: (H) => [
      { q: 'Can I charge from a wall socket?', a: `You can, but Milieu Centraal sets conditions: an earthed socket with wiring suited to long charging, on a separate properly fused circuit under the ${L(H).norm} standard, a cable with a charging protector, and never an extension lead. It is also slow. For daily charging a charge point or wallbox is safer.` },
      { q: 'Is an 11 kW charger worth it if my car charges slower?', a: `Not for speed: the car’s on-board charger decides how much power it takes. If your car charges at ${H.num(L(H).kw_3x25_laag, 1)} kW, it also charges at ${H.num(L(H).kw_3x25_laag, 1)} kW on an ${H.num(L(H).kw_3x25)} kW charger. A faster charger can still be useful for a next car.` },
      { q: 'What does a year of home charging cost?', a: `That depends on your distance and your contract. At ${ct(H, L(H).stroom_contract)} per kWh and ${H.num(H.M.kwhPer100MC(), 1)} kWh per hundred kilometres, a hundred kilometres costs about ${ct(H, H.M.kwhPer100MC() * L(H).stroom_contract)}. Public charging at Milieu Centraal’s average price costs about double, fast charging nearly three times. Multiply by your yearly distance for a yearly figure.` },
      { q: 'What is smart charging?', a: `A set-up that makes charging depend on electricity use in the house, the supply of green power or the electricity price. You can, for instance, have the car charge when power is cheaper. Ask your installer which chargers support it.` },
    ],
  },
});
