import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd, uiterlijk } from './_gemeen';

const tabel = (H: Helpers) => {
  const d = H.lang === 'nl'; const t = H.P.mc.hybride.tabel;
  const rij = (k: 'tussen' | 'hoek' | 'twee' | 'vrij', naam: string) => (['matig', 'redelijk', 'goed'] as const).map((n) => [`${naam}, ${d ? n : { matig: 'poor', redelijk: 'fair', goed: 'good' }[n]}`, `${H.num(t[k][n][0])} m³`, `${H.num(t[k][n][2])} m³ + ${H.num(t[k][n][3] - t[k][n][1])} kWh`, H.eur(t[k][n][4])]);
  return H.table(
    d ? ['Woning en isolatie', 'Gas nu', 'Met hybride', 'Besparing per jaar'] : ['House and insulation', 'Gas now', 'With hybrid', 'Saving per year'],
    [...rij('tussen', d ? 'Tussenwoning' : 'Terraced'), ...rij('hoek', d ? 'Hoekwoning' : 'End-of-terrace')],
    d ? `Milieu Centraal, ${mcd(H, 'mc_hybride')}; gas ${H.eur(H.P.mc.gasprijs, 2)}/m³, stroom ${H.eur(H.P.mc.stroomprijs, 2)}/kWh` : `Milieu Centraal, ${mcd(H, 'mc_hybride')}; gas ${H.eur(H.P.mc.gasprijs, 2)}/m³, power ${H.eur(H.P.mc.stroomprijs, 2)}/kWh`,
    ['l', 'r', 'r', 'r'],
  );
};
const vb = (H: Helpers) => H.M.hybride('hoek', 'redelijk', H.P.exemple.valeurs.gas, H.P.mc.gasprijs, H.P.mc.stroomprijs);
const isde = (H: Helpers) => H.M.isdeWarmtepomp({ kw: H.P.mc.hybride.kw, aplus: false, slim: false, eerste: true, installatie: 2026, gekocht2026: true }).bedrag;

export default defineGuide({
  id: 'hybride-warmtepomp',
  group: 'warmte',
  order: 3,
  mini: 'hybride',
  miniHref: 'warmtepomp-kosten',
  tool: 'mini',
  related: ['warmtepomp-kosten', 'warmtepomp', 'warmtepompboiler', 'isolatie'],
  sources: ['mc_hybride', 'isde_wp', 'meldcode_hybride'],
  nl: {
    slug: 'hybride-warmtepomp',
    nav: 'Hybride warmtepomp',
    card: 'Besparing per jaar en terugverdientijd bij uw gasverbruik.',
    title: 'Hybride warmtepomp 2026: besparing en terugverdientijd',
    description: 'Hybride warmtepomp: hoeveel gas u bespaart, hoeveel stroom erbij komt en in hoeveel jaar hij terug is, bij uw gasverbruik. Met cijfers van Milieu Centraal.',
    h1: 'Hybride warmtepomp: wat bespaart hij bij u, en wanneer is hij terug?',
    intro: 'Wat bespaart een hybride warmtepomp bij u? Vul uw gasverbruik in en kies woningtype en isolatie. De rekenhulp zet de verhouding uit de tabel van Milieu Centraal om naar uw huis: minder gas, meer stroom, besparing en terugverdientijd.',
    resume: (H) => `Een hybride warmtepomp verwarmt het huis grotendeels met buitenlucht en laat de cv-ketel bijspringen op koude dagen en voor warm water. Milieu Centraal schrijft dat u zo 60 tot 70 procent bespaart op het gas voor verwarming. In de tabel per woningtype rekent het dat door: een hoekwoning met redelijke isolatie gaat van ${H.num(H.P.mc.hybride.tabel.hoek.redelijk[0])} naar ${H.num(H.P.mc.hybride.tabel.hoek.redelijk[2])} m³ gas per jaar, met ${H.num(H.P.mc.hybride.tabel.hoek.redelijk[3] - H.P.mc.hybride.tabel.hoek.redelijk[1])} kWh stroom erbij, en bespaart ${H.eur(H.P.mc.hybride.tabel.hoek.redelijk[4])} per jaar. Die verhouding passen wij toe op uw eigen verbruik en uw eigen prijzen. <!--ex-->Bij ${H.num(H.P.exemple.valeurs.gas)} m³ gas komt dat uit op ${H.eur(vb(H).perJaar)} per jaar.<!--/ex--> Een hybride van ${H.num(H.P.mc.hybride.kw)} kW kost gemiddeld ${H.eur(H.P.mc.hybride.prijs)} met installatie en btw, als de cv-ketel goed is. In 2026 krijgt u voor zo’n pomp ${H.eur(isde(H))} ISDE zonder A+++-label; tekent u de offerte uiterlijk ${uiterlijk(H)}, dan houdt u dat bedrag volgens het voornemen van RVO ook als de pomp in 2027 komt. De terugverdientijd is netto prijs gedeeld door besparing per jaar.`,
    body: (H) => `<h2>Wat een hybride warmtepomp bespaart volgens Milieu Centraal</h2>
${tabel(H)}
<p>De bedragen gaan uit van ${H.eur(H.P.mc.gasprijs, 2)} per m³ gas en ${H.eur(H.P.mc.stroomprijs, 2)} per kWh: het gemiddelde dat ${H.src('mc_hybride', 'Milieu Centraal')} verwacht voor ${H.P.mc.periode}. Betaalt u nu meer of minder, pas dan de prijzen in de rekenhulp aan.</p>
<h2>Hoe de rekenhulp uw huis inschat</h2>
<p>Uit de rij van uw woningtype en isolatie halen we twee verhoudingen: welk deel van het gas wegvalt, en hoeveel kWh stroom elke bespaarde m³ vervangt. Die passen we toe op uw verbruik. Wie veel meer stookt dan het gemiddelde, ziet de besparing meegroeien. Het vastrecht voor gas blijft, want de cv-ketel blijft hangen.</p>
<h2>De prijs na ISDE</h2>
<p>Een hybride valt onder de lucht-water-formule van RVO: startbedrag plus bedrag per kW. Het bedrag van uw model staat in de ${H.src('meldcode_hybride', 'Meldcodelijst')}. Voor 2027 heeft RVO een lager bedrag per kW aangekondigd; wat dat voor u betekent ziet u bij ${H.a('warmtepomp-kosten', 'de kosten van een warmtepomp')}.</p>`,
    faqs: (H) => [
      { q: 'Heb ik een nieuwe cv-ketel nodig bij een hybride?', a: `Alleen als de oude op is. Milieu Centraal noemt ${H.eur(H.P.mc.hybride.prijs)} voor een hybride naast een goede cv-ketel en ${H.eur(H.P.mc.hybride.prijs_nieuwe_ketel)} met een nieuwe ketel erbij. Een oude ketel die binnen een paar jaar vervangen moet worden, maakt het verschil met een volledig elektrische pomp kleiner.` },
      { q: 'Waarom is de besparing bij goede isolatie kleiner?', a: `Omdat er minder gas te besparen valt. Een goed geïsoleerde hoekwoning stookt volgens Milieu Centraal ${H.num(H.P.mc.hybride.tabel.hoek.goed[0])} m³ per jaar en bespaart met een hybride ${H.eur(H.P.mc.hybride.tabel.hoek.goed[4])}. Zo’n huis is vaak al klaar voor een volledig elektrische warmtepomp, die daar meer bespaart.` },
      { q: 'Telt het warme water mee in de besparing?', a: `Nauwelijks. Een hybride warmtepomp verwarmt het huis; het warme water voor douche en keuken blijft meestal van de cv-ketel komen. Wilt u ook daar van het gas af, kijk dan naar een warmtepompboiler of later naar een volledig elektrische pomp met voorraadvat.` },
      { q: 'Kan ik eerst een hybride nemen en later volledig elektrisch?', a: `Ja, Milieu Centraal noemt dat juist als manier om de overstap en de kosten over meer jaren te verdelen. Isoleer intussen: met goede isolatie en overal HR++-glas is een huis volgens Milieu Centraal waarschijnlijk klaar voor volledig elektrisch, en dan vervalt ook het vastrecht voor gas.` },
    ],
  },
  en: {
    slug: 'hybrid-heat-pump',
    nav: 'Hybrid heat pump',
    card: 'Yearly saving and payback at your gas use.',
    title: 'Hybrid heat pump 2026: savings and payback for Dutch homes',
    description: 'Hybrid heat pump in the Netherlands: how much gas you save, how much power you add and how many years it takes to pay back, at your own gas use and prices.',
    h1: 'Hybrid heat pump: what does it save you, and when is it paid back?',
    intro: 'What does a hybrid heat pump save you? Enter your gas use and choose your type of house and insulation. The calculator applies the ratio from Milieu Centraal’s table to your house: less gas, more electricity, the saving and the payback time.',
    resume: (H) => `A hybrid heat pump heats the house mostly with outside air and lets the gas boiler help on cold days and for hot water. Milieu Centraal, the Dutch government-funded energy advice centre, says this saves 60 to 70 percent of the gas used for heating. Its table by type of house works that out: an end-of-terrace house with fair insulation goes from ${H.num(H.P.mc.hybride.tabel.hoek.redelijk[0])} to ${H.num(H.P.mc.hybride.tabel.hoek.redelijk[2])} m³ of gas a year, adds ${H.num(H.P.mc.hybride.tabel.hoek.redelijk[3] - H.P.mc.hybride.tabel.hoek.redelijk[1])} kWh of electricity and saves ${H.eur(H.P.mc.hybride.tabel.hoek.redelijk[4])} a year. We apply that ratio to your own use and prices. <!--ex-->At ${H.num(H.P.exemple.valeurs.gas)} m³ of gas that comes to ${H.eur(vb(H).perJaar)} a year.<!--/ex--> A ${H.num(H.P.mc.hybride.kw)} kW hybrid costs ${H.eur(H.P.mc.hybride.prijs)} on average with installation and VAT, if the gas boiler is in good order. In 2026 such a pump gets ${H.eur(isde(H))} in ISDE grant without an A+++ label; sign the quote by ${uiterlijk(H)} and, under RVO’s plan, you keep that amount even if the pump is fitted in 2027. Payback is the net price divided by the yearly saving.`,
    body: (H) => `<h2>What a hybrid heat pump saves, per Milieu Centraal</h2>
${tabel(H)}
<p>The amounts assume ${H.eur(H.P.mc.gasprijs, 2)} per m³ of gas and ${H.eur(H.P.mc.stroomprijs, 2)} per kWh: the average ${H.src('mc_hybride', 'Milieu Centraal')} expects for ${H.P.mc.periode}. If you pay more or less now, change the prices in the calculator.</p>
<h2>How the calculator scales it to your house</h2>
<p>From the row for your type of house and insulation we take two ratios: the share of gas that goes, and how many kWh of electricity replace each m³ saved. We apply them to your use. If you burn much more than average, the saving grows with it. The fixed gas charge stays, because the gas boiler stays.</p>
<h2>The price after ISDE</h2>
<p>A hybrid falls under RVO’s air-to-water formula: base amount plus an amount per kW. Your model’s amount is in the ${H.src('meldcode_hybride', 'RVO heat pump list')}. For 2027 RVO has announced a lower per-kW amount; what that means for you is on ${H.a('warmtepomp-kosten', 'heat pump cost')}.</p>`,
    faqs: (H) => [
      { q: 'Do I need a new gas boiler with a hybrid?', a: `Only if the old one is worn out. Milieu Centraal gives ${H.eur(H.P.mc.hybride.prijs)} for a hybrid next to a good boiler and ${H.eur(H.P.mc.hybride.prijs_nieuwe_ketel)} with a new boiler as well. An old boiler that needs replacing within a few years narrows the gap with an all-electric pump.` },
      { q: 'Why is the saving smaller with good insulation?', a: `Because there is less gas to save. A well-insulated end-of-terrace house burns ${H.num(H.P.mc.hybride.tabel.hoek.goed[0])} m³ a year according to Milieu Centraal and saves ${H.eur(H.P.mc.hybride.tabel.hoek.goed[4])} with a hybrid. Such a house is often ready for an all-electric heat pump, which saves more.` },
      { q: 'Is hot water part of the saving?', a: `Hardly. A hybrid heat pump heats the house; hot water for the shower and kitchen usually still comes from the gas boiler. If you want to get that off gas too, look at a heat-pump water heater, or later at an all-electric pump with a storage tank.` },
      { q: 'Can I start with a hybrid and go all-electric later?', a: `Yes, Milieu Centraal presents that as a way to spread the switch and its cost over more years. Insulate in the meantime: with good insulation and HR++ glazing throughout, a house is probably ready for all-electric, and then the fixed gas charge goes too.` },
    ],
  },
});
