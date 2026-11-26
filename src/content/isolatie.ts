import { defineGuide, type Helpers } from '../lib/guide-types';
import { mcd } from './_gemeen';

const rang = (H: Helpers, t: 'tussen' | 'hoek' | 'twee' | 'vrij') => H.M.rangschik(t, H.P.mc.gasprijs);
const NAAM: Record<string, [string, string]> = { spouw: ['spouwmuur', 'cavity wall'], dak: ['schuin dak', 'pitched roof'], vloer: ['vloer', 'floor'], glas: ['HR++-glas', 'HR++ glazing'], gevel: ['gevel aan de buitenkant', 'external facade'], triple: ['triple glas in nieuwe kozijnen', 'triple glazing in new frames'] };
const tabel = (H: Helpers) => {
  const d = H.lang === 'nl';
  return H.table(
    d ? ['Maatregel (hoekwoning)', 'Netto', 'Per jaar', 'Terug in'] : ['Measure (end-of-terrace)', 'Net', 'Per year', 'Pays back in'],
    rang(H, 'hoek').map((x) => [NAAM[x.m][d ? 0 : 1], H.eur(x.netto), H.eur(x.perJaar), `${H.num(x.jaren, 1)} ${d ? 'jaar' : 'years'}`]),
    d ? `Kosten, subsidie en gasbesparing: Milieu Centraal; gas ${H.eur(H.P.mc.gasprijs, 2)}/m³` : `Cost, grant and gas saving: Milieu Centraal; gas ${H.eur(H.P.mc.gasprijs, 2)}/m³`,
    ['l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'isolatie',
  group: 'isolatie',
  order: 10,
  mini: 'isorank',
  miniHref: 'home',
  tool: 'mini',
  related: ['spouwmuurisolatie', 'dakisolatie', 'vloerisolatie', 'kozijnen-vervangen', 'gevelisolatie'],
  sources: ['mc_spouw', 'mc_dak', 'mc_vloer', 'mc_glas', 'mc_gevel', 'isde_iso'],
  nl: {
    slug: 'isolatie',
    nav: 'Welke isolatie eerst?',
    card: 'Zes maatregelen gerangschikt op terugverdientijd, per woningtype.',
    title: 'Isolatie 2026: welke maatregel verdient zich snelst terug',
    description: 'Isolatie per woningtype: spouwmuur, dak, vloer, HR++-glas, gevel en triple glas gerangschikt op netto prijs en terugverdientijd, bij uw eigen gasprijs.',
    h1: 'Isolatie: welke maatregel verdient zich in uw huis het snelst terug?',
    intro: 'Welke isolatie eerst? Kies uw woningtype en vul uw gasprijs in. De rekenhulp zet zes maatregelen op volgorde van terugverdientijd, met de gemiddelde kosten, subsidie en besparing van Milieu Centraal.',
    resume: (H) => { const r = rang(H, 'hoek'); return `Niet elke isolatie levert per euro evenveel op. Milieu Centraal publiceert voor vier woningtypen wat een maatregel gemiddeld kost, hoeveel subsidie erbij hoort en hoeveel gas hij per jaar bespaart. Deel de netto prijs door de besparing en u ziet in hoeveel jaar de maatregel zichzelf terugbetaalt. In een hoekwoning komt ${NAAM[r[0].m][0]} dan bovenaan: netto ${H.eur(r[0].netto)} voor ${H.num(r[0].m3)} m³ gas minder, terug in ${H.num(r[0].jaren, 1)} jaar bij ${H.eur(H.P.mc.gasprijs, 2)} per m³. Daarna volgen ${NAAM[r[1].m][0]} en ${NAAM[r[2].m][0]}. Gevelisolatie aan de buitenkant en triple glas in nieuwe kozijnen besparen ook, maar kosten zoveel dat ze zich pas na tientallen jaren terugverdienen, tenzij u toch al moet renoveren. De volgorde verandert met uw gasprijs en met wat al gedaan is. Vink in de rekenhulp aan wat u al heeft: die maatregel valt weg en de volgende schuift op.`; },
    body: (H) => `<h2>De rangorde van isolatie in een hoekwoning</h2>
${tabel(H)}
<p>De bedragen komen van de pagina’s van Milieu Centraal over ${H.src('mc_spouw', 'spouwmuur')}, ${H.src('mc_dak', 'dak')}, ${H.src('mc_vloer', 'vloer')}, ${H.src('mc_glas', 'glas')} en ${H.src('mc_gevel', 'gevel')}, gelezen op ${H.date(H.P.retrieved_at)}. De subsidie in die tabellen is die van Milieu Centraal voor een gemiddeld huis; voor uw eigen m² rekent elke pagina de ISDE opnieuw uit.</p>
<h2>Waarom gemiddelden, en wat ze niet zeggen</h2>
<p>Een gemiddelde zegt niets over uw offerte. Het helpt wel om te kiezen waar u begint. Een spouwmuur van een tussenwoning kost volgens Milieu Centraal ${H.eur(H.M.mc('spouw', 'tussen').kosten)}, die van een vrijstaand huis ${H.eur(H.M.mc('spouw', 'vrij').kosten)}: de verhouding met de besparing blijft ongeveer gelijk. Vraag altijd twee of drie offertes en reken die na op de pagina van de maatregel.</p>
<h2>Twee maatregelen binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden</h2>
<p>Wie twee maatregelen plant, haalt het dubbele basisbedrag van de ISDE. Dat verkort de terugverdientijd van beide. Reken het na op ${H.a('isde-subsidie', 'ISDE voor een combinatie')} (${mcd(H, 'mc_spouw')}).</p>`,
    faqs: (H) => [
      { q: 'Waarom staat de gevel aan de buitenkant zo laag?', a: `Omdat hij duur is. Milieu Centraal noemt voor een hoekwoning ${H.eur(H.M.mc('gevel', 'hoek').kosten)} voor ${H.num(H.P.mc.gevel_m2.hoek)} m² gevel, tegen ${H.eur(H.M.mc('gevel', 'hoek').eur)} besparing per jaar. Het is vooral zinvol bij een huis zonder spouw, of als de gevel toch al opgeknapt moet worden en de steiger er dus al staat.` },
      { q: 'Klopt de volgorde ook voor een vrijstaand huis?', a: `Grotendeels. Vrijstaande huizen hebben meer muur, dak en vloer, dus zowel de kosten als de besparing zijn hoger. Kies in de rekenhulp uw woningtype: de tabellen van Milieu Centraal per type geven de volgorde voor uw huis bij uw eigen gasprijs.` },
      { q: 'Moet ik ventileren na het isoleren?', a: `Een beter geïsoleerd huis is ook luchtdichter, dus goed ventileren wordt belangrijker. De ISDE geeft eenmalig ${H.eur(H.P.isde.ventilatie)} voor ventilatie als u die samen met isolatie laat aanbrengen. Ventilatie alleen verdubbelt het bedrag voor de isolatie niet; daarvoor is een tweede isolatiemaatregel of een warmtepomp nodig.` },
      { q: 'Kan ik zelf isoleren en toch subsidie krijgen?', a: `Nee. Voor de ISDE moet een bouw- of installatiebedrijf de isolatie aanbrengen. Zelf isoleren is wel goedkoper: Milieu Centraal noemt voor een hoekwoning ongeveer ${H.eur(H.P.mc.vloer_zelf_hoek)} aan materiaal voor de vloer. U mist dan de subsidie en de garantie van het bedrijf.` },
    ],
  },
  en: {
    slug: 'insulation',
    nav: 'Which insulation first?',
    card: 'Six measures ranked by payback, by type of house.',
    title: 'Home insulation 2026: which measure pays back first (NL)',
    description: 'Home insulation in the Netherlands by type of house: cavity wall, roof, floor, HR++, facade and triple glazing ranked by net price and payback at your gas price',
    h1: 'Home insulation: which measure pays for itself fastest?',
    intro: 'Which home insulation first? Choose your type of house and enter your gas price. The calculator ranks six measures by payback time, using Milieu Centraal’s average cost, grant and saving.',
    resume: (H) => { const r = rang(H, 'hoek'); return `Not every kind of insulation returns the same per euro. Milieu Centraal, the Dutch government-funded energy advice centre, publishes for four types of house what a measure costs on average, the grant that goes with it and how much gas it saves a year. Divide the net price by the saving and you see how many years the measure takes to pay for itself. In an end-of-terrace house the ${NAAM[r[0].m][1]} comes first: ${H.eur(r[0].netto)} net for ${H.num(r[0].m3)} m³ less gas, paid back in ${H.num(r[0].jaren, 1)} years at ${H.eur(H.P.mc.gasprijs, 2)} per m³. Next come the ${NAAM[r[1].m][1]} and the ${NAAM[r[2].m][1]}. External facade insulation and triple glazing in new frames also save gas, but cost so much that they take decades to pay back, unless you have to renovate anyway. The order shifts with your gas price and with what is already done. Tick what you already have in the calculator: that measure drops out and the next one moves up.`; },
    body: (H) => `<h2>The home insulation ranking in an end-of-terrace house</h2>
${tabel(H)}
<p>The amounts come from Milieu Centraal’s pages on ${H.src('mc_spouw', 'cavity walls')}, ${H.src('mc_dak', 'roofs')}, ${H.src('mc_vloer', 'floors')}, ${H.src('mc_glas', 'glazing')} and ${H.src('mc_gevel', 'facades')}, read on ${H.date(H.P.retrieved_at)}. The grant in those tables is Milieu Centraal’s figure for an average house; for your own m² each measure’s page works out the ISDE again.</p>
<h2>Why averages, and what they do not tell you</h2>
<p>An average says nothing about your quote. It does help you choose where to start. A cavity wall costs ${H.eur(H.M.mc('spouw', 'tussen').kosten)} in a terraced house and ${H.eur(H.M.mc('spouw', 'vrij').kosten)} in a detached one, Milieu Centraal says: the ratio to the saving stays roughly the same. Always get two or three quotes and check them on the page for that measure.</p>
<h2>Two measures within ${H.num(H.P.isde.aanvraag_maanden)} months</h2>
<p>Plan two measures and you get double the ISDE base amount, which shortens the payback of both. Check it on ${H.a('isde-subsidie', 'ISDE for a combination')} (${mcd(H, 'mc_spouw')}).</p>`,
    faqs: (H) => [
      { q: 'Why does external facade insulation rank so low?', a: `Because it is expensive. For an end-of-terrace house Milieu Centraal gives ${H.eur(H.M.mc('gevel', 'hoek').kosten)} for ${H.num(H.P.mc.gevel_m2.hoek)} m² of facade, against a saving of ${H.eur(H.M.mc('gevel', 'hoek').eur)} a year. It mainly makes sense for a house without a cavity, or when the facade needs work anyway.` },
      { q: 'Does the order hold for a detached house?', a: `Mostly. Detached houses have more wall, roof and floor, so both cost and saving are higher. Choose your type of house in the calculator: Milieu Centraal’s tables by type give the order for your house at your own gas price.` },
      { q: 'Do I need ventilation after insulating?', a: `A better-insulated house is also more airtight, so good ventilation matters more. ISDE pays a one-off ${H.eur(H.P.isde.ventilatie)} for ventilation fitted together with insulation. Ventilation on its own does not double the insulation amount; that takes a second insulation measure or a heat pump.` },
      { q: 'Can I insulate myself and still get the grant?', a: `No. For ISDE a building or installation company must fit the insulation. Doing it yourself is cheaper: Milieu Centraal puts the materials for an end-of-terrace floor at about ${H.eur(H.P.mc.vloer_zelf_hoek)}. You then miss the grant and the guarantee a company gives on its work.` },
    ],
  },
});
