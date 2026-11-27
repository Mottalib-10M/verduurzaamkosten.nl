import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelIso, vl, opening27, uiterlijk, overgang } from './_gemeen';

const V = (H: Helpers) => H.P.exemple.valeurs;
const combi = (H: Helpers) => {
  const a = H.M.isdeIsolatie('spouw', V(H).spouw_m2, { dubbel: true }), b = H.M.isdeIsolatie('vloer', V(H).vloer_m2, { dubbel: true });
  const a1 = H.M.isdeIsolatie('spouw', V(H).spouw_m2), b1 = H.M.isdeIsolatie('vloer', V(H).vloer_m2);
  return { samen: a.bedrag + b.bedrag, los: a1.bedrag + b1.bedrag };
};

export default defineGuide({
  id: 'isde-subsidie',
  group: 'subsidie',
  order: 0,
  mini: 'isdecombi',
  miniHref: 'home',
  tool: 'mini',
  related: ['warmtepomp-kosten', 'spouwmuurisolatie', 'vloerisolatie', 'kozijnen-vervangen'],
  sources: ['isde_iso', 'isde_wp', 'isde_2026', 'isde_2027', 'stcrt_isde_2027', 'isde_woning'],
  nl: {
    slug: 'isde-subsidie',
    nav: 'ISDE-subsidie',
    card: 'ISDE voor twee maatregelen samen, met verdubbeling en termijnen.',
    title: 'ISDE subsidie 2026 en 2027: bedrag voor uw combinatie',
    description: 'ISDE subsidie 2026 en 2027: bedrag per m² en per kW, verdubbeling bij twee maatregelen binnen 24 maanden, biobased bonus en termijnen. Met gratis rekenhulp.',
    h1: 'ISDE-subsidie: hoeveel voor uw combinatie van maatregelen?',
    intro: 'ISDE subsidie voor uw combinatie. Kies twee maatregelen en hun oppervlakte, en of er een warmtepomp bij komt. U ziet het totaal, met de verdubbeling die RVO geeft als u meer dan één maatregel uitvoert.',
    resume: (H) => `De ISDE (Investeringssubsidie duurzame energie en energiebesparing) van RVO betaalt woningeigenaren een vast bedrag per m² isolatie, per m² glas of per warmtepomp. Voor isolatie die in 2025 of later is uitgevoerd verdubbelt het basisbedrag zodra u meer dan één isolatiemaatregel uitvoert, of isolatie combineert met een warmtepomp, zonneboiler of aansluiting op een warmtenet. De volgende maatregel moet binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de vorige komen. De bonus voor biobased materiaal telt daarbij niet dubbel. Voor ${H.num(V(H).spouw_m2)} m² spouwmuur en ${H.num(V(H).vloer_m2)} m² vloer is dat samen ${H.eur(combi(H).samen)} in plaats van ${H.eur(combi(H).los)} los. Per type isolatie krijgt u maar één keer ISDE; vloer en bodem boven elkaar, of dak en zoldervloer in één ruimte, leveren maar één van de twee op. U vraagt elke maatregel aan binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de uitvoering. Voor 2027 opent het loket op ${opening27(H)}; de bedragen voor warmtepomp en glas in 2027 zijn ${vl(H)}.`,
    body: (H) => `<h2>ISDE subsidie per m² isolatie</h2>
${tabelIso(H)}
<p>Bron: ${H.src('isde_iso')}. De woning moet gebouwd zijn vóór ${H.date(H.P.isde.bouwjaar_voor)}, en een bouw- of installatiebedrijf voert de isolatie uit. Zelf isoleren geeft geen subsidie.</p>
<h2>Wat niet meetelt</h2>
<p>Een aanbouw, een nieuwe verdieping, een nieuwe dakkapel of een erbij getrokken garage krijgt geen ISDE, net als delen die worden afgebroken en opnieuw opgebouwd. Binnenmuren en scheidingswanden zijn geen gevel. Sinds ${H.date(H.P.isde.isolatie.uf_schuim_uit)} is er geen subsidie meer voor UF-schuim. Koopwoningen in de provincie Groningen en in Aa en Hunze, Noordenveld en Tynaarlo krijgen geen ISDE voor isolatie; daar loopt een eigen regeling via SNN.</p>
<h2>Ventilatie en glas</h2>
<p>Voor ventilatie krijgt u eenmalig ${H.eur(H.P.isde.ventilatie)}, alleen samen met isolatie; ventilatie alleen verdubbelt niets. Glas heeft eigen bedragen per m², tussen ${H.num(H.P.isde.glas.min)} en ${H.num(H.P.isde.glas.max)} m². RVO noemt voor glas een tweede aanvraag binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden, maar geen verdubbeling; daarom rekent ${H.a('kozijnen-vervangen', 'de glaspagina')} zonder.</p>
<h2>2027</h2>
<p>Voor 2027 zijn de bedragen lager voor lucht-water-warmtepompen en voor triple glas in nieuwe kozijnen, en hoger voor HR++-glas en voor spouwmuurisolatie (${H.eur(H.P.isde.isolatie.spouw.per_m2_2027, 2)} per m² voor werk vanaf 1 januari 2027). De andere isolatiebedragen blijven gelijk. Voor de warmtepomp en voor triple glas in nieuwe kozijnen: ${overgang(H)} Die bedragen zijn ${vl(H)} (${H.src('isde_2027')}; ${H.src('stcrt_isde_2027')}).</p>`,
    faqs: (H) => [
      { q: 'Moet ik de twee maatregelen tegelijk aanvragen?', a: `Nee. U vraagt elke maatregel apart aan, binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de uitvoering ervan. Bij de tweede aanvraag krijgt u het verdubbelde bedrag als die maatregel binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de eerste is uitgevoerd. Bewaar dus de facturen met de datum van uitvoering van beide maatregelen.` },
      { q: 'Telt een warmtepomp als tweede maatregel?', a: `Ja, voor de isolatie. Combineert u isolatie binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden met een warmtepomp, een zonneboiler of een aansluiting op een warmtenet, dan verdubbelt het basisbedrag van die isolatie. Het bedrag van de warmtepomp zelf verandert daardoor niet; dat hangt alleen af van type, vermogen en label.` },
      { q: 'Wanneer kan ik ISDE voor 2027 aanvragen?', a: `RVO opent het loket voor 2027 op ${opening27(H)} om twaalf uur. Aanvragen voor maatregelen uit 2026 kunnen ook daarna nog, zolang u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de uitvoering blijft. Het jaar van uitvoering en aankoop bepaalt welke bedragen gelden.` },
      { q: 'Geldt de ISDE ook voor een nieuwbouwhuis?', a: `Niet voor een recent huis. De woning moet gebouwd zijn vóór ${H.date(H.P.isde.bouwjaar_voor)}, of u moet aantonen dat de omgevingsvergunning vóór ${H.date(H.P.isde.vergunning_voor)} is aangevraagd. Voor oudere huizen gelden de bedragen in de tabel, zowel voor isolatie als voor een warmtepomp.` },
      { q: 'Krijg ik ISDE als ik huur?', a: `De ISDE is er volgens RVO voor eigenaar-bewoners: u bent eigenaar van de woning en woont er zelf. Voor zakelijke gebruikers heeft RVO aparte pagina’s met eigen voorwaarden. Een huurder die zelf wil verduurzamen, overlegt eerst met de verhuurder. Deze rekenhulp rekent alleen met de bedragen en regels voor woningeigenaren.` },
    ],
  },
  en: {
    slug: 'isde-grant',
    nav: 'ISDE grant',
    card: 'ISDE for two measures together, with doubling and deadlines.',
    title: 'ISDE grant 2026 and 2027: Dutch subsidy for your upgrades',
    description: 'ISDE subsidie, the Dutch home energy grant, 2026 and 2027: amount per m² and per kW, double rate for two measures within 24 months, bonus and deadlines.',
    h1: 'ISDE grant: how much for your combination of upgrades?',
    intro: 'The ISDE grant for your combination. Choose two measures and their area, and whether a heat pump comes with them. You see the total, including the doubling RVO gives when you carry out more than one measure.',
    resume: (H) => `The ISDE (Investeringssubsidie duurzame energie en energiebesparing), run by the Netherlands Enterprise Agency RVO, pays home owners a fixed amount per m² of insulation, per m² of glazing or per heat pump. For insulation done in 2025 or later the base amount doubles as soon as you carry out more than one insulation measure, or combine insulation with a heat pump, a solar water heater or a district heating connection. The next measure must follow within ${H.num(H.P.isde.aanvraag_maanden)} months of the previous one. The bonus for bio-based material is not doubled. For ${H.num(V(H).spouw_m2)} m² of cavity wall and ${H.num(V(H).vloer_m2)} m² of floor that comes to ${H.eur(combi(H).samen)} together instead of ${H.eur(combi(H).los)} separately. You get ISDE only once per type of insulation; floor and crawl-space ground stacked, or roof and attic floor in one space, count as one. Each measure is applied for within ${H.num(H.P.isde.aanvraag_maanden)} months of the work. For 2027 applications open on ${opening27(H)}; the 2027 amounts for heat pumps and glazing are ${vl(H)}.`,
    body: (H) => `<h2>ISDE grant per m² of insulation</h2>
${tabelIso(H)}
<p>Source: ${H.src('isde_iso')}. The house must have been built before ${H.date(H.P.isde.bouwjaar_voor)}, and a building or installation company must do the work. Do-it-yourself insulation gets no grant.</p>
<h2>What does not count</h2>
<p>An extension, a new storey, a new dormer or a garage brought into the house gets no ISDE, nor do parts demolished and rebuilt. Interior and party walls are not facade. Since ${H.date(H.P.isde.isolatie.uf_schuim_uit)} there is no grant for UF foam. Owner-occupied homes in the province of Groningen and in Aa en Hunze, Noordenveld and Tynaarlo get no ISDE for insulation; a separate scheme runs there through SNN.</p>
<h2>Ventilation and glazing</h2>
<p>Ventilation gets a one-off ${H.eur(H.P.isde.ventilatie)}, only together with insulation; ventilation alone doubles nothing. Glazing has its own amounts per m², between ${H.num(H.P.isde.glas.min)} and ${H.num(H.P.isde.glas.max)} m². RVO mentions a second glazing application within ${H.num(H.P.isde.aanvraag_maanden)} months but no doubling, so ${H.a('kozijnen-vervangen', 'the glazing page')} calculates without it.</p>
<h2>2027</h2>
<p>For 2027 the amounts are lower for air-to-water heat pumps and for triple glazing in new frames, and higher for HR++ glazing and for cavity wall insulation (${H.eur(H.P.isde.isolatie.spouw.per_m2_2027, 2)} per m² for work from 1 January 2027). The other insulation amounts stay the same. For the heat pump and for triple glazing in new frames: ${overgang(H)} Those amounts are ${vl(H)} (${H.src('isde_2027')}; ${H.src('stcrt_isde_2027')}).</p>`,
    faqs: (H) => [
      { q: 'Do I have to apply for both measures at once?', a: `No. You apply for each measure separately, within ${H.num(H.P.isde.aanvraag_maanden)} months of the work. On the second application you get the doubled amount if that measure was done within ${H.num(H.P.isde.aanvraag_maanden)} months of the first. So keep the invoices showing the date each job was done.` },
      { q: 'Does a heat pump count as the second measure?', a: `Yes, for the insulation. Combine insulation within ${H.num(H.P.isde.aanvraag_maanden)} months with a heat pump, a solar water heater or a district heating connection, and the base amount for that insulation doubles. The heat pump’s own amount does not change; it depends only on type, output and label.` },
      { q: 'When can I apply for ISDE in 2027?', a: `RVO opens applications for 2027 on ${opening27(H)} at noon. Applications for work done in 2026 can still be made after that, as long as you stay within ${H.num(H.P.isde.aanvraag_maanden)} months of the work. The year of the work and of the purchase decides which amounts apply.` },
      { q: 'Does ISDE cover a newly built house?', a: `Not a recent one. The house must have been built before ${H.date(H.P.isde.bouwjaar_voor)}, or you must show that the planning permit was applied for before ${H.date(H.P.isde.vergunning_voor)}. For older houses the amounts in the table apply, both for insulation and for a heat pump.` },
      { q: 'Can I get ISDE as a tenant?', a: `RVO says the ISDE is for owner-occupiers: you own the home and live in it yourself. For business users RVO has separate pages with their own conditions. A tenant who wants to make upgrades should first talk to the landlord. This calculator only uses the amounts and rules for home owners.` },
    ],
  },
});
