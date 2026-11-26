import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd } from './_gemeen';

const bouwjaarTabel = (H: Helpers) => {
  const d = H.lang === 'nl';
  return H.table(
    d ? ['Bouwjaar', 'Isolatie bij de bouw', 'Zuinig verwarmen met een warmtepomp?'] : ['Built', 'Insulation when built', 'Efficient heating with a heat pump?'],
    d ? [['tot en met 1992', 'verschillend', 'hangt af van de na-isolatie'], ['1993 tot 2000', 'redelijk', 'ja, als er HR++-glas is'], ['2001 tot 2014', 'redelijk tot goed', 'ja'], ['2015 tot nu', 'goed tot zeer goed', 'ja']]
      : [['up to 1992', 'varies', 'depends on later insulation'], ['1993 to 2000', 'fair', 'yes, with HR++ glazing'], ['2001 to 2014', 'fair to good', 'yes'], ['2015 to now', 'good to very good', 'yes']],
    d ? `Milieu Centraal, ${mcd(H, 'mc_volledig')}` : `Milieu Centraal, ${mcd(H, 'mc_volledig')}`,
    ['l', 'l', 'l'],
  );
};
const besparing = (H: Helpers, t: 'hoek' | 'tussen') => H.M.mc('spouw', t);

export default defineGuide({
  id: 'warmtepomp',
  group: 'warmte',
  order: 1,
  mini: 'warmtepomp',
  miniHref: 'warmtepomp-kosten',
  tool: 'mini',
  related: ['warmtepomp-kosten', 'hybride-warmtepomp', 'isolatie', 'spouwmuurisolatie'],
  sources: ['mc_volledig', 'mc_hybride', 'isde_wp'],
  nl: {
    slug: 'warmtepomp',
    nav: 'Is mijn huis klaar?',
    card: 'Volledig elektrisch, hybride of eerst isoleren: de toets per bouwjaar.',
    title: 'Warmtepomp 2026: is uw huis klaar, of eerst hybride?',
    description: 'Warmtepomp of eerst isoleren? Toets uw bouwjaar, glas, dak, spouw en vloer aan de tabel van Milieu Centraal: volledig elektrisch, hybride of eerst isoleren.',
    h1: 'Warmtepomp: is uw huis klaar voor volledig elektrisch?',
    intro: 'Een warmtepomp verwarmt met lager water dan een cv-ketel. Of dat in uw huis warm genoeg wordt, hangt af van bouwjaar en isolatie. Vul ze in: u ziet wat nog ontbreekt.',
    resume: (H) => `Een volledig elektrische warmtepomp werkt zuinig als het huis de warmte vasthoudt, want hij stookt met water van een lagere temperatuur dan een cv-ketel. Milieu Centraal geeft daarvoor een eenvoudige toets per bouwjaar. Huizen vanaf 2001 zijn bij de bouw redelijk tot goed geïsoleerd en kunnen in de regel zuinig met een warmtepomp verwarmen. Tussen 1993 en 2000 kan dat ook, maar alleen als er HR++-glas in zit. Bij huizen tot en met 1992 hangt het af van wat er later is geïsoleerd: dak, spouwmuur, vloer en glas. Is dat nog niet gebeurd, dan is een hybride warmtepomp naast de cv-ketel de logische tussenstap, of eerst isoleren. Daarnaast kijkt u naar de afgifte: vloerverwarming of lagetemperatuurradiatoren. Milieu Centraal rekent rond ${H.eur(H.P.mc.volledig.radiatoren)} extra voor nieuwe radiatoren in woonkamer, keuken en badkamer. De rekenhulp hierboven doet die toets voor uw huis en noemt wat ontbreekt.`,
    body: (H) => `<h2>Klaar voor een warmtepomp: de toets per bouwjaar</h2>
${bouwjaarTabel(H)}
<p>De tabel komt van ${H.src('mc_volledig', 'Milieu Centraal, volledig elektrische warmtepomp')}. “Goed” betekent daar: dak- en vloerisolatie van dertien centimeter of meer, spouwmuurisolatie en overal HR++-glas. Met alles goed geïsoleerd is het huis volgens Milieu Centraal waarschijnlijk klaar om volledig van het gas af te gaan.</p>
<h2>Wat eerst, als het huis niet klaar is</h2>
<p>Isoleren verlaagt het gasverbruik meteen, ook zonder warmtepomp. Een spouwmuur is vaak de goedkoopste stap: Milieu Centraal noemt voor een hoekwoning een besparing van ${H.num(besparing(H, 'hoek').m3)} m³ gas per jaar. De volgorde per woningtype vindt u op ${H.a('isolatie', 'welke isolatie eerst')}. Isoleert u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de warmtepomp, dan verdubbelt de ISDE voor die isolatie.</p>
<h2>Hybride als tussenstap</h2>
<p>Een ${H.a('hybride-warmtepomp', 'hybride warmtepomp')} neemt het grootste deel van de verwarming over en laat de cv-ketel bijspringen op koude dagen en voor warm water. Milieu Centraal noemt voor een hoekwoning met redelijke isolatie een besparing van ${H.eur(H.P.mc.hybride.tabel.hoek.redelijk[4])} per jaar bij de gemiddelde energieprijzen ${H.P.mc.periode}.</p>`,
    faqs: (H) => [
      { q: 'Mijn huis is van 1975 en de spouw is gevuld: is dat genoeg?', a: `Meestal niet. Voor huizen tot en met 1992 kijkt Milieu Centraal naar alle vier: glas, dak, spouw en vloer. Met alleen een gevulde spouw blijft het warmteverlies via dak, vloer en ramen groot, en moet een volledig elektrische pomp met te heet water werken. Een hybride of eerst isoleren ligt dan meer voor de hand.` },
      { q: 'Moet ik mijn radiatoren vervangen?', a: `Niet altijd. Met vloerverwarming of grote radiatoren lukt het vaak met lager water. In de woonkamer, keuken en badkamer zijn soms lagetemperatuurradiatoren nodig; Milieu Centraal rekent rond ${H.eur(H.P.mc.volledig.radiatoren)} extra. Een installateur meet dat bij de opname, vraag erom in de offerte.` },
      { q: 'Wat bespaart volledig elektrisch tegenover gas?', a: `Milieu Centraal noemt voor een hoekwoning met goede isolatie een besparing rond ${H.eur(H.P.mc.volledig.besparing_hoek_goed)} per jaar, inclusief het vastrecht voor gas van ${H.eur(H.P.mc.vastrecht_gas)} dat verdwijnt als u ook elektrisch kookt. Met redelijke isolatie is het meer, maar wordt het huis minder makkelijk warm met de pomp alleen.` },
      { q: 'Geeft deze toets ook de ISDE?', a: `Nee, deze pagina zegt alleen of het huis klaar is. Wat de warmtepomp netto kost na ISDE, in 2026 of in 2027, ziet u op de pagina over de kosten van een warmtepomp. Daar staat ook de overgangsregel bij aankoop uiterlijk eind 2026.` },
    ],
  },
  en: {
    slug: 'heat-pump',
    nav: 'Is my house ready?',
    card: 'All-electric, hybrid or insulate first: the check by build year.',
    title: 'Heat pump 2026: is your Dutch house ready, or go hybrid?',
    description: 'Heat pump or insulate first? Check your build year, glazing, roof, cavity and floor against Milieu Centraal’s table: all-electric, hybrid or insulate first.',
    h1: 'Heat pump in the Netherlands: is your house ready for all-electric?',
    intro: 'A heat pump heats with cooler water than a gas boiler. Whether that keeps your house warm depends on its age and insulation. Enter them to see what is still missing.',
    resume: (H) => `An all-electric heat pump runs efficiently only if the house holds its heat, because it heats with water at a lower temperature than a gas boiler. Milieu Centraal, the Dutch government-funded energy advice centre, gives a simple check by build year. Houses built from 2001 onwards were insulated fairly to well when built and can usually be heated efficiently with a heat pump. Between 1993 and 2000 that also works, but only with HR++ double glazing. For houses up to 1992 it depends on what was insulated later: roof, cavity wall, floor and glazing. If that has not been done, a hybrid heat pump next to the gas boiler is the logical step in between, or insulating first. You also look at the heat emitters: underfloor heating or low-temperature radiators. Milieu Centraal puts new radiators in the living room, kitchen and bathroom at about ${H.eur(H.P.mc.volledig.radiatoren)} extra. The calculator runs that check for your house and lists what is missing.`,
    body: (H) => `<h2>The heat pump check by build year</h2>
${bouwjaarTabel(H)}
<p>The table comes from ${H.src('mc_volledig', 'Milieu Centraal on all-electric heat pumps')}. “Good” there means roof and floor insulation of thirteen centimetres or more, an insulated cavity wall and HR++ glazing throughout. With all of that, the house is probably ready to come off gas altogether, Milieu Centraal says.</p>
<h2>What first, if the house is not ready</h2>
<p>Insulating cuts gas use straight away, with or without a heat pump. A cavity wall is often the cheapest step: Milieu Centraal puts the saving for an end-of-terrace house at ${H.num(besparing(H, 'hoek').m3)} m³ of gas a year. The order by type of house is on ${H.a('isolatie', 'which insulation first')}. Insulate within ${H.num(H.P.isde.aanvraag_maanden)} months of the heat pump and the ISDE grant for that insulation doubles.</p>
<h2>Hybrid as a step in between</h2>
<p>A ${H.a('hybride-warmtepomp', 'hybrid heat pump')} takes over most of the heating and lets the gas boiler help on cold days and for hot water. For an end-of-terrace house with fair insulation, Milieu Centraal gives a saving of ${H.eur(H.P.mc.hybride.tabel.hoek.redelijk[4])} a year at average energy prices for ${H.P.mc.periode}.</p>`,
    faqs: (H) => [
      { q: 'My house dates from 1975 and the cavity is filled: is that enough?', a: `Usually not. For houses up to 1992, Milieu Centraal looks at all four: glazing, roof, cavity wall and floor. With only the cavity filled, heat loss through roof, floor and windows stays high, and an all-electric pump has to run with water that is too hot. A hybrid, or insulating first, makes more sense.` },
      { q: 'Do I need to replace my radiators?', a: `Not always. With underfloor heating or large radiators, cooler water often works. The living room, kitchen and bathroom sometimes need low-temperature radiators; Milieu Centraal puts that at about ${H.eur(H.P.mc.volledig.radiatoren)} extra. An installer checks this during the survey, so ask for it in the quote.` },
      { q: 'What does all-electric save compared with gas?', a: `For an end-of-terrace house with good insulation, Milieu Centraal gives a saving of around ${H.eur(H.P.mc.volledig.besparing_hoek_goed)} a year, including the fixed gas charge of ${H.eur(H.P.mc.vastrecht_gas)} that disappears if you also cook electrically. With fair insulation the saving is larger, but the pump alone heats the house less easily.` },
      { q: 'Does this check also show the ISDE grant?', a: `No, this page only says whether the house is ready. What the heat pump costs net after the ISDE grant, in 2026 or in 2027, is on the heat pump cost page. That page also explains the rule for buying by the end of 2026.` },
    ],
  },
});
