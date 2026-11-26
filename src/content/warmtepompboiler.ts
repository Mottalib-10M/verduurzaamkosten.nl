import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd } from './_gemeen';

const gasKost = (H: Helpers) => H.P.mc.warmwater_m3 * H.P.mc.gasprijs;
/** Stroom tegen dezelfde jaarkosten : het omslagpunt in kWh. */
const omslag = (H: Helpers) => gasKost(H) / H.P.mc.stroomprijs;

export default defineGuide({
  id: 'warmtepompboiler',
  group: 'warmte',
  order: 4,
  mini: 'wpboiler',
  miniHref: 'warmtepomp-kosten',
  tool: 'mini',
  related: ['hybride-warmtepomp', 'warmtepomp-kosten', 'isde-subsidie', 'warmtepomp'],
  sources: ['mc_warmwater', 'meldcode_boiler', 'isde_wp', 'isde_2026'],
  nl: {
    slug: 'warmtepompboiler',
    nav: 'Warmtepompboiler',
    card: 'Warm water per jaar: cv-ketel tegenover warmtepompboiler.',
    title: 'Warmtepompboiler 2026: kosten per jaar tegenover de cv-ketel',
    description: 'Warmtepompboiler: wat kost uw warme water per jaar met de cv-ketel en met de boiler, wat blijft er over na ISDE en wanneer is hij terug? Met uw eigen offerte.',
    h1: 'Warmtepompboiler: wat kost uw warme water per jaar?',
    intro: 'Een warmtepompboiler maakt warm water met stroom in plaats van gas. Vul het stroomverbruik van het model en de prijs uit uw offerte in: u ziet het verschil per jaar en de terugverdientijd.',
    resume: (H) => `Een gemiddeld huishouden verbruikt volgens Milieu Centraal ${H.num(H.P.mc.warmwater_m3)} m³ gas per jaar voor warm water. Bij de gasprijs van ${H.eur(H.P.mc.gasprijs, 2)} per m³ die Milieu Centraal voor ${H.P.mc.periode} verwacht, kost dat ${H.eur(gasKost(H))} per jaar. Een warmtepompboiler neemt dat over met stroom. Hoeveel stroom, staat op het energielabel of de productkaart van het model, in kWh per jaar; die waarde verschilt per model en per tapprofiel, dus vult u hem zelf in. Zolang de boiler minder dan ${H.num(omslag(H))} kWh per jaar gebruikt, is hij bij ${H.eur(H.P.mc.stroomprijs, 2)} per kWh goedkoper dan het gas. Een warmtepompboiler valt onder de ISDE: het bedrag staat per model in de Meldcodelijst van RVO, bijvoorbeeld ${H.eur(H.P.isde.meldcode_boiler.j2026)} voor een boiler van tweehonderd liter in 2026, net als in 2024 en 2025. RVO schrijft dat voor warmtepompboilers in 2026 alles hetzelfde bleef als in 2025. De cv-ketel blijft voor de verwarming, dus het vastrecht voor gas blijft.`,
    body: (H) => `<h2>Waarom wij geen prijs voor een warmtepompboiler voorstellen</h2>
<p>Er is geen officiële prijslijst voor warmtepompboilers, en Milieu Centraal publiceert er op dit moment geen gemiddelde prijs voor. Een getal verzinnen doen we niet: de rekenhulp wacht op de prijs uit uw offerte en op het stroomverbruik van het model.</p>
<h2>Het stroomverbruik vinden</h2>
<p>Op het Europese energielabel van een boiler staat het jaarlijkse stroomverbruik in kWh, bij een tapprofiel (M, L, XL). Kies het profiel dat bij uw huishouden past: een groter profiel betekent meer warm water per dag. Een boiler zonder warmtepomp gebruikt veel meer: Milieu Centraal noemt voor een elektrische boiler van meer dan twintig liter bijna ${H.num(H.P.mc.elektrische_boiler_kwh)} kWh per jaar bij een gemiddeld huishouden.</p>
<h2>ISDE en aanvragen</h2>
<p>Het subsidiebedrag hangt af van het model, niet van een formule per kW: zoek het op in de Meldcodelijst, zoals de ${H.src('meldcode_boiler', 'fiche van de DeWarmte Pomp T 200 L')}. Een installatiebedrijf plaatst de boiler, en u vraagt aan binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden. Combineert u hem met isolatie binnen die termijn, dan verdubbelt de ISDE voor die isolatie (${H.src('isde_wp', 'RVO')}).</p>`,
    faqs: (H) => [
      { q: 'Hoeveel gas gebruikt mijn huishouden voor warm water?', a: `Milieu Centraal noemt ${H.num(H.P.mc.warmwater_m3)} m³ per jaar voor een gemiddeld huishouden. Wie lang of vaak doucht, of een groot bad gebruikt, zit hoger. Een gemiddelde douchebeurt van ruim zeven minuten kost volgens Milieu Centraal ongeveer vijfenvijftig liter warm water, een bad bijna het dubbele.` },
      { q: 'Is een warmtepompboiler zinvol naast een hybride warmtepomp?', a: `Vaak wel. Een hybride verwarmt het huis maar laat het warme water meestal aan de cv-ketel over. Met een warmtepompboiler erbij gaat ook dat deel van het gas weg. Het vastrecht blijft zolang de cv-ketel of het gasfornuis aangesloten is.` },
      { q: 'Waar staat de boiler het best?', a: `In een ruimte die niet te koud wordt, zoals een berging of zolder, met plaats voor het vat en een afvoer voor condenswater. Een boiler die lucht uit een onverwarmde ruimte haalt, werkt in de winter minder zuinig. Uw installateur controleert dat bij de opname.` },
      { q: 'Verandert de ISDE voor boilers in 2027?', a: `RVO noemt voor 2027 alleen wijzigingen voor lucht-water-warmtepompen en glas, en het einde van de subsidie voor een elektrische kookvoorziening. Over warmtepompboilers zegt de pagina niets. Het bedrag per model in de Meldcodelijst voor 2027 is nog niet gepubliceerd; kijk na de opening opnieuw.` },
    ],
  },
  en: {
    slug: 'heat-pump-water-heater',
    nav: 'Heat-pump water heater',
    card: 'Hot water per year: gas boiler against heat-pump water heater.',
    title: 'Heat-pump water heater 2026: running cost against gas (NL)',
    description: 'Heat-pump water heater in the Netherlands: what your hot water costs a year with the gas boiler and with the heater, what is left after ISDE, and the payback.',
    h1: 'Heat-pump water heater: what does your hot water cost a year?',
    intro: 'A heat-pump water heater makes hot water with electricity instead of gas. Enter the model’s power use and the price in your quote to see the yearly difference and the payback time.',
    resume: (H) => `An average Dutch household uses ${H.num(H.P.mc.warmwater_m3)} m³ of gas a year for hot water, according to Milieu Centraal, the government-funded energy advice centre. At the ${H.eur(H.P.mc.gasprijs, 2)} per m³ gas price Milieu Centraal expects for ${H.P.mc.periode}, that costs ${H.eur(gasKost(H))} a year. A heat-pump water heater takes this over with electricity. How much electricity is on the model’s energy label or product sheet, in kWh per year; it differs by model and load profile, so you enter it yourself. As long as the heater uses less than ${H.num(omslag(H))} kWh a year, it is cheaper than gas at ${H.eur(H.P.mc.stroomprijs, 2)} per kWh. Heat-pump water heaters qualify for the ISDE grant: the amount per model is on RVO’s heat pump list, for example ${H.eur(H.P.isde.meldcode_boiler.j2026)} for a two-hundred-litre heater in 2026, as in 2024 and 2025. RVO says nothing changed for these heaters in 2026 compared with 2025. The gas boiler stays for heating, so the fixed gas charge stays too.`,
    body: (H) => `<h2>Why we do not suggest a heat-pump water heater price</h2>
<p>There is no official price list for heat-pump water heaters, and Milieu Centraal does not currently publish an average price for them. We do not make one up: the calculator waits for the price in your quote and the model’s power use.</p>
<h2>Finding the power use</h2>
<p>A water heater’s European energy label shows its yearly electricity use in kWh, for a load profile (M, L, XL). Pick the profile that fits your household: a larger profile means more hot water a day. A heater without a heat pump uses far more: Milieu Centraal gives almost ${H.num(H.P.mc.elektrische_boiler_kwh)} kWh a year for an electric heater of over twenty litres in an average household.</p>
<h2>ISDE and applying</h2>
<p>The grant depends on the model, not on a per-kW formula: look it up in the list (Meldcodelijst), such as the ${H.src('meldcode_boiler', 'entry for the DeWarmte Pomp T 200 L')}. An installation company fits the heater, and you apply within ${H.num(H.P.isde.aanvraag_maanden)} months. Combine it with insulation inside that window and the ISDE grant for that insulation doubles (${H.src('isde_wp', 'RVO')}).</p>`,
    faqs: (H) => [
      { q: 'How much gas does my household use for hot water?', a: `Milieu Centraal gives ${H.num(H.P.mc.warmwater_m3)} m³ a year for an average household. Long or frequent showers, or a big bath, push it up. An average shower of just over seven minutes uses about fifty-five litres of hot water, according to Milieu Centraal.` },
      { q: 'Does a heat-pump water heater make sense next to a hybrid heat pump?', a: `Often, yes. A hybrid heats the house but usually leaves hot water to the gas boiler. Adding a heat-pump water heater takes that share of gas away too. The fixed gas charge stays as long as the boiler or a gas hob is connected.` },
      { q: 'Where should the heater go?', a: `In a space that does not get too cold, such as a storeroom or attic, with room for the tank and a drain for condensation. A heater that draws air from an unheated space works less efficiently in winter. Your installer checks this during the survey.` },
      { q: 'Does the ISDE grant for water heaters change in 2027?', a: `RVO lists 2027 changes only for air-to-water heat pumps and glazing, plus the end of the grant for electric cooking. Its page says nothing about heat-pump water heaters. The per-model amounts in the list for 2027 have not been published yet.` },
    ],
  },
});
