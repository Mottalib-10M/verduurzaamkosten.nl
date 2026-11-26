import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelWp, vl, uiterlijk, opening27, mcd } from './_gemeen';

const wp = (H: Helpers, installatie: 2026 | 2027, gekocht2026: boolean, aplus = true, slim = false, kw = H.P.mc.hybride.kw) => H.M.isdeWarmtepomp({ kw, aplus, slim, eerste: true, installatie, gekocht2026 }).bedrag;

export default defineGuide({
  id: 'warmtepomp-kosten',
  group: 'warmte',
  order: 2,
  mini: 'wpkosten',
  miniHref: 'hybride-warmtepomp',
  tool: 'mini',
  related: ['warmtepomp', 'hybride-warmtepomp', 'isde-subsidie', 'warmtepompboiler'],
  sources: ['isde_wp', 'isde_2026', 'isde_2027', 'meldcode_hybride', 'mc_hybride', 'mc_volledig'],
  nl: {
    slug: 'warmtepomp-kosten',
    nav: 'Warmtepomp kosten',
    card: 'Prijs van uw offerte min ISDE, bij installatie in 2026 of in 2027.',
    title: 'Warmtepomp kosten 2026: netto na ISDE, en wat 2027 verandert',
    description: 'Warmtepomp kosten 2026 en 2027: uw offerteprijs min ISDE, startbedrag, bedrag per kW, A+++-bonus en de overgangsregel bij aankoop vóór 1 januari. Met rekenhulp.',
    h1: 'Warmtepomp kosten: netto na ISDE, in 2026 of in 2027',
    intro: 'Vul de prijs uit uw offerte en het vermogen in. U ziet wat de warmtepomp netto kost bij installatie dit jaar, en wat er overblijft van de subsidie als hij pas in 2027 hangt.',
    resume: (H) => `Voor een lucht-water- of hybride warmtepomp krijgt een woningeigenaar in 2026 een startbedrag van ${H.eur(H.P.isde.warmtepomp['2026'].start)} plus ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)} per kW vanaf de eerste kW, en ${H.eur(H.P.isde.warmtepomp['2026'].label_bonus)} extra bij energielabel A+++. Een pomp van ${H.num(H.P.mc.hybride.kw)} kW met A+++ levert zo ${H.eur(wp(H, 2026, true))} op. Voor 2027 heeft RVO een verlaging aangekondigd: ${H.eur(H.P.isde.warmtepomp['2027'].per_kw)} per kW, een A+++-bonus van ${H.eur(H.P.isde.warmtepomp['2027'].label_bonus)} en een nieuwe bonus van ${H.eur(H.P.isde.warmtepomp['2027'].slim_bonus)} voor slimme aansturing. Dezelfde pomp, slim en A+++, krijgt dan ${H.eur(wp(H, 2027, false, true, true))}. Die bedragen zijn ${vl(H)}: ze staan nog niet in een gepubliceerde regeling. Wie uiterlijk ${uiterlijk(H)} koopt, met getekende opdracht, en in 2027 laat installeren, houdt volgens hetzelfde voornemen het bedrag van 2026, maar zonder bonus voor slimme aansturing. U vraagt aan binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na installatie, en de installatie doet een bedrijf.`,
    body: (H) => `<h2>Wat de ISDE geeft, per jaar</h2>
${tabelWp(H)}
<p>Bron: ${H.src('isde_2026')} en ${H.src('isde_2027')}. RVO schrijft dat de pagina over 2027 wordt aangevuld “zodra de wijzigingen definitief zijn”. Tot dan rekenen we 2027 als voorlopig en zetten we dat bij elk bedrag.</p>
<h2>Welk type valt onder deze rekenhulp</h2>
<p>De formule met startbedrag en bedrag per kW geldt voor lucht-water-warmtepompen, ook als hybride naast de cv-ketel. Het bedrag op de ${H.src('meldcode_hybride', 'Meldcodelijst voor een hybride van ' + H.num(H.P.isde.meldcode_hybride.kw) + ' kW')} is in 2026 ${H.eur(H.P.isde.meldcode_hybride.j2026)}: precies startbedrag plus ${H.num(H.P.isde.meldcode_hybride.kw)} keer het bedrag per kW, zonder A+++. Voor water-water- en bodemwarmtepompen zegt RVO dat er in 2026 niets verandert ten opzichte van 2025 en dat de bedragen per kW in 2027 gelijk blijven; het bedrag van uw model staat in de Meldcodelijst.</p>
<h2>Uitgesloten sinds 2026</h2>
<p>Split-lucht-waterwarmtepompen met een vulgewicht onder ${H.num(H.P.isde.split_uit.kg)} kg en een koudemiddel met een GWP boven ${H.num(H.P.isde.split_uit.gwp)} krijgen geen ISDE meer. Een tweede of volgende pomp krijgt alleen het bedrag per kW. De woning moet gebouwd zijn vóór ${H.date(H.P.isde.bouwjaar_voor)}.</p>
<h2>Wat een warmtepomp gemiddeld kost</h2>
<p>Er is geen officiële prijslijst. ${H.src('mc_hybride', 'Milieu Centraal')} noemt voor een hybride van ${H.num(H.P.mc.hybride.kw)} kW gemiddeld ${H.eur(H.P.mc.hybride.prijs)} inclusief installatie en btw, of ${H.eur(H.P.mc.hybride.prijs_nieuwe_ketel)} met een nieuwe cv-ketel erbij (${mcd(H, 'mc_hybride')}). Voor een volledig elektrische lucht-water-pomp van ${H.num(H.P.mc.volledig.lucht_kw)} kW noemt het ${H.eur(H.P.mc.volledig.lucht_prijs)}, met een bodembron ${H.eur(H.P.mc.volledig.bodem_prijs)}. Gebruik die getallen alleen om uw offerte te plaatsen. Aanvragen kan in 2027 vanaf ${opening27(H)}, ${H.a('isde-subsidie', 'ook voor isolatie erbij')}.</p>`,
    faqs: (H) => [
      { q: 'Moet ik mijn warmtepomp nog dit jaar laten plaatsen?', a: `Niet per se. Volgens het voornemen van RVO houdt u het bedrag van 2026 als u uiterlijk ${uiterlijk(H)} koopt, met een getekende offerte of opdrachtbevestiging, en de pomp in 2027 laat installeren. Bewaar dat bewijs: u stuurt het mee met de aanvraag. Wie later koopt, valt onder de lagere bedragen van 2027.` },
      { q: 'Krijg ik de bonus voor slimme aansturing al in 2026?', a: `Nee. Die bonus van ${H.eur(H.P.isde.warmtepomp['2027'].slim_bonus)} bestaat pas vanaf 2027, voor pompen die via EEBus, S2 of Matter communiceren; u ontvangt hem volgens RVO één keer. Een pomp die in 2026 is gekocht en in 2027 wordt geplaatst krijgt hem volgens RVO niet, ook niet als hij slim is.` },
      { q: 'Wat als ik al een warmtepomp heb?', a: `Voor een tweede of volgende lucht-water-pomp krijgt u in 2026 alleen ${H.eur(H.P.isde.warmtepomp['2026'].tweede_per_kw)} per kW, zonder startbedrag en zonder labelbonus. Voor een pomp van ${H.num(H.P.isde.meldcode_hybride.kw)} kW is dat ${H.eur(H.P.isde.meldcode_hybride.tweede)}, zoals de Meldcodelijst ook vermeldt. Voor 2027 heeft RVO dat bedrag nog niet genoemd.` },
      { q: 'Mag ik de warmtepomp zelf installeren?', a: `Nee. RVO eist dat een installatiebedrijf de volledige installatie doet, anders krijgt u geen subsidie. U vraagt aan na de installatie, binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden, met de factuur en het betaalbewijs. De pomp moet nieuw zijn: voor een tweedehands pomp is er geen subsidie.` },
      { q: 'Telt isolatie mee voor de warmtepomp-subsidie?', a: `Andersom. De warmtepomp verhoogt niet zelf, maar isolatie die u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden ernaast laat uitvoeren krijgt het dubbele basisbedrag per m². Combineer dus waar het kan, plan de isolatie binnen die termijn en reken het na in de rekenhulp voor een combinatie van maatregelen.` },
    ],
  },
  en: {
    slug: 'heat-pump-cost',
    nav: 'Heat pump cost',
    card: 'Your quote minus the ISDE grant, installed in 2026 or in 2027.',
    title: 'Heat pump cost 2026: net after ISDE in the Netherlands, 2027',
    description: 'Warmtepomp kosten in the Netherlands, 2026 and 2027: your quote minus the ISDE grant, base amount, per-kW rate, A+++ bonus and the rule for buying before 2027.',
    h1: 'Heat pump cost in the Netherlands: net after ISDE, 2026 or 2027',
    intro: 'Your heat pump cost, net. Enter the price in your quote and the output. You see what the heat pump costs net if installed this year, and what is left of the grant if it only goes in during 2027.',
    resume: (H) => `For an air-to-water or hybrid heat pump, a Dutch home owner gets an ISDE grant in 2026 of ${H.eur(H.P.isde.warmtepomp['2026'].start)} as a base amount plus ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)} per kW from the first kW, and ${H.eur(H.P.isde.warmtepomp['2026'].label_bonus)} more with an A+++ energy label. A ${H.num(H.P.mc.hybride.kw)} kW pump with A+++ therefore gets ${H.eur(wp(H, 2026, true))}. For 2027, RVO has announced a cut: ${H.eur(H.P.isde.warmtepomp['2027'].per_kw)} per kW, an A+++ bonus of ${H.eur(H.P.isde.warmtepomp['2027'].label_bonus)} and a new ${H.eur(H.P.isde.warmtepomp['2027'].slim_bonus)} bonus for smart control. The same pump, smart and A+++, would then get ${H.eur(wp(H, 2027, false, true, true))}. Those amounts are ${vl(H)}: they are not yet in published rules. If you buy by ${uiterlijk(H)}, with a signed order, and have it installed in 2027, the same plan lets you keep the 2026 amount, but without the smart-control bonus. You apply within ${H.num(H.P.isde.aanvraag_maanden)} months of installation, and a company must install it.`,
    body: (H) => `<h2>Heat pump cost: what ISDE pays, by year</h2>
${tabelWp(H)}
<p>Source: ${H.src('isde_2026')} and ${H.src('isde_2027')}. RVO says the 2027 page will be completed “once the changes are final”. Until then we treat 2027 as provisional and say so next to every amount.</p>
<h2>Which types this calculator covers</h2>
<p>The base-amount-plus-per-kW formula applies to air-to-water heat pumps, including hybrids next to a gas boiler. The amount on the ${H.src('meldcode_hybride', 'RVO list for a ' + H.num(H.P.isde.meldcode_hybride.kw) + ' kW hybrid')} in 2026 is ${H.eur(H.P.isde.meldcode_hybride.j2026)}: exactly the base amount plus ${H.num(H.P.isde.meldcode_hybride.kw)} times the per-kW rate, without A+++. For water-to-water and ground-source heat pumps, RVO says nothing changes in 2026 compared with 2025 and that per-kW amounts stay the same in 2027; your model’s amount is in the list (Meldcodelijst).</p>
<h2>Excluded since 2026</h2>
<p>Split air-to-water units holding under ${H.num(H.P.isde.split_uit.kg)} kg of refrigerant with a GWP above ${H.num(H.P.isde.split_uit.gwp)} no longer qualify. A second or further pump gets only the per-kW amount. The house must have been built before ${H.date(H.P.isde.bouwjaar_voor)}.</p>
<h2>What a heat pump costs on average</h2>
<p>There is no official price list. ${H.src('mc_hybride', 'Milieu Centraal')}, the government-funded energy advice centre, quotes ${H.eur(H.P.mc.hybride.prijs)} on average for a ${H.num(H.P.mc.hybride.kw)} kW hybrid including installation and VAT, or ${H.eur(H.P.mc.hybride.prijs_nieuwe_ketel)} with a new gas boiler (${mcd(H, 'mc_hybride')}). For an all-electric ${H.num(H.P.mc.volledig.lucht_kw)} kW air-to-water pump it quotes ${H.eur(H.P.mc.volledig.lucht_prijs)}, and ${H.eur(H.P.mc.volledig.bodem_prijs)} with a ground loop. Use those figures only to place your own quote. Applications for 2027 open on ${opening27(H)}, ${H.a('isde-subsidie', 'insulation included')}.</p>`,
    faqs: (H) => [
      { q: 'Should I get my heat pump installed this year?', a: `Not necessarily. Under RVO’s plan you keep the 2026 amount if you buy by ${uiterlijk(H)}, with a signed quote or order confirmation, and have the pump installed in 2027. Keep that proof: you send it with the application. Buy later and the lower 2027 amounts apply.` },
      { q: 'Can I get the smart-control bonus in 2026?', a: `No. The ${H.eur(H.P.isde.warmtepomp['2027'].slim_bonus)} bonus only exists from 2027, for pumps that communicate through EEBus, S2 or Matter; RVO says you receive it once. A pump bought in 2026 and installed in 2027 does not get it, according to RVO, even if it is smart.` },
      { q: 'What if I already have a heat pump?', a: `For a second or further air-to-water pump you get only ${H.eur(H.P.isde.warmtepomp['2026'].tweede_per_kw)} per kW in 2026, with no base amount and no label bonus. For a ${H.num(H.P.isde.meldcode_hybride.kw)} kW pump that is ${H.eur(H.P.isde.meldcode_hybride.tweede)}, as the RVO list also shows. RVO has not yet given that amount for 2027.` },
      { q: 'Can I install the heat pump myself?', a: `No. RVO requires an installation company to do the whole installation, or there is no grant. You apply after installation, within ${H.num(H.P.isde.aanvraag_maanden)} months, with the invoice and proof of payment. The pump must be new: a second-hand pump gets no grant.` },
      { q: 'Does insulation increase the heat pump grant?', a: `The other way round. The heat pump amount does not rise, but insulation done within ${H.num(H.P.isde.aanvraag_maanden)} months of it gets double the base amount per m². Combine where you can, plan the insulation inside that window, and check it in the calculator for a combination of measures.` },
    ],
  },
});
