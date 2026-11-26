import type { PageText, Helpers } from '../lib/guide-types';
import type { SourceKey } from '../lib/engine/params';
import { tabelWp, tabelIso, mcd, vl, uiterlijk, opening27 } from './_gemeen';

const V = (H: Helpers) => H.P.exemple.valeurs;
const wp = (H: Helpers, jaar: 2026 | 2027) => H.M.isdeWarmtepomp({ kw: H.P.mc.hybride.kw, aplus: false, slim: false, eerste: true, installatie: jaar, gekocht2026: false }).bedrag;
const rang = (H: Helpers) => H.M.rangschik('hoek', H.P.mc.gasprijs);
const NAAM: Record<string, [string, string]> = { spouw: ['spouwmuur', 'cavity wall'], dak: ['schuin dak', 'pitched roof'], vloer: ['vloer', 'floor'], glas: ['HR++-glas', 'HR++ glazing'], gevel: ['gevel aan de buitenkant', 'external facade'], triple: ['triple glas met nieuwe kozijnen', 'triple glazing with new frames'] };
const rangTabel = (H: Helpers) => {
  const d = H.lang === 'nl';
  return H.table(
    d ? ['Volgorde (hoekwoning)', 'Kosten', 'Subsidie', 'Gas minder per jaar', 'Terug in'] : ['Order (end-of-terrace)', 'Cost', 'Grant', 'Less gas a year', 'Pays back in'],
    rang(H).map((x, i) => [`${i + 1}. ${NAAM[x.m][d ? 0 : 1]}`, H.eur(x.kosten), H.eur(x.subsidie), `${H.num(x.m3)} m³`, `${H.num(x.jaren, 1)} ${d ? 'jaar' : 'years'}`]),
    d ? `Milieu Centraal, gemiddelden voor een hoekwoning; gas ${H.eur(H.P.mc.gasprijs, 2)}/m³` : `Milieu Centraal, averages for an end-of-terrace house; gas ${H.eur(H.P.mc.gasprijs, 2)}/m³`,
    ['l', 'r', 'r', 'r', 'r'],
  );
};

const vb = (H: Helpers) => {
  const spouw = H.M.isdeIsolatie('spouw', V(H).spouw_m2, { dubbel: true }).bedrag, vloer = H.M.isdeIsolatie('vloer', V(H).vloer_m2, { dubbel: true }).bedrag;
  const isdeWp = wp(H, 2026), hyb = H.M.hybride('hoek', 'matig', V(H).gas, H.P.mc.gasprijs, H.P.mc.stroomprijs);
  const kSpouw = H.M.mc('spouw', 'hoek').kosten, kVloer = H.M.mc('vloer', 'hoek').kosten, kWp = H.P.mc.hybride.prijs;
  const netto = kSpouw + kVloer + kWp - spouw - vloer - isdeWp;
  return { spouw, vloer, isdeWp, hyb, kSpouw, kVloer, kWp, netto, besparing: H.M.mc('spouw', 'hoek').eur + H.M.mc('vloer', 'hoek').eur + hyb.perJaar };
};

const nlText: PageText = {
  slug: '',
  nav: 'Home',
  card: '',
  title: 'Verduurzamen kosten 2026: netto prijs na ISDE, ook in 2027',
  description: 'Wat kost verduurzamen netto? Warmtepomp, isolatie en glas na ISDE in 2026 en volgens het voornemen voor 2027, met uw offerte en de cijfers van Milieu Centraal.',
  h1: 'Verduurzamen: wat kost uw maatregel netto, in 2026 en in 2027?',
  intro: 'Wat zijn de kosten van verduurzamen? Kies een maatregel, vul vermogen of oppervlakte en de prijs uit uw offerte in. U ziet de subsidie (ISDE) en de netto prijs bij installatie in 2026, en wat het plan van de overheidsdienst RVO voor 2027 betekent.',
  resume: (H) => `Verduurzamen kost geld, maar de overheid betaalt een deel terug via de ISDE, de Investeringssubsidie duurzame energie en energiebesparing van RVO. Voor een hybride of lucht-water-warmtepomp is dat in 2026 een startbedrag van ${H.eur(H.P.isde.warmtepomp['2026'].start)} plus ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)} per kW: ${H.eur(wp(H, 2026))} voor een pomp van ${H.num(H.P.mc.hybride.kw)} kW. Voor isolatie is het een vast bedrag per m², dat verdubbelt als u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden een tweede maatregel uitvoert. Voor 2027 heeft RVO wijzigingen aangekondigd: minder per kW voor lucht-water-warmtepompen, ${H.eur(H.P.isde.warmtepomp['2027'].per_kw)} in plaats van ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)}, en een lagere subsidie voor triple glas. Die bedragen zijn ${vl(H)}. Wie uiterlijk ${uiterlijk(H)} koopt en in 2027 laat installeren, houdt volgens het voornemen het bedrag van 2026. Deze site rekent met de prijs uit uw eigen offerte; waar u die nog niet heeft, staat het gemiddelde van Milieu Centraal ingevuld, met de datum van de bron. Wij verzinnen geen prijzen.`,
  body: (H) => `<h2>Hoe deze site de kosten van verduurzamen berekent</h2>
<p>Elke pagina beantwoordt één vraag met één rekenhulp. De subsidiebedragen komen van RVO, de uitvoerder van de ISDE. De gemiddelde kosten en besparingen komen van Milieu Centraal, de onafhankelijke voorlichter over energie die door de overheid wordt gefinancierd. De btw-regels komen van de Belastingdienst, de regels voor een dakkapel van IPLO, het informatiepunt van de overheid voor de Omgevingswet. Bij elk bedrag staat de datum waarop wij de bron hebben gelezen, in de bronnen onderaan de pagina.</p>
<p>Wat wij niet doen: een prijs voor uw woning verzinnen. Een offerte hangt af van uw huis, uw installateur en het moment. Voor werk waarvoor geen betrouwbaar gemiddelde bestaat, zoals een dakkapel of een warmtepompboiler, blijft het prijsveld leeg tot u het zelf invult. Het voorbeeld dat u op elke pagina ziet, is steeds hetzelfde huis: ${H.P.exemple.description.nl.replace(/^Voorbeeld: /, 'een ')}.</p>

<h2>De ISDE voor warmtepompen, in 2026 en in 2027</h2>
${tabelWp(H)}
<p>Voor lucht-water- en hybride warmtepompen rekent RVO met een formule: een startbedrag plus een bedrag per kW thermisch vermogen, met een bonus als de pomp een A+++-label heeft. Het bedrag van uw model staat in de Meldcodelijst van RVO; de rekenhulp volgt de formule. Voor 2027 kondigt RVO een lager bedrag per kW aan, een hogere bonus voor het A+++-label en een nieuwe bonus voor slimme aansturing. Elke warmtepomp krijgt minimaal ${H.eur(H.P.isde.warmtepomp.minimum)}. Voor een pomp van ${H.num(H.P.mc.hybride.kw)} kW zonder bonussen gaat de ISDE zo van ${H.eur(wp(H, 2026))} in 2026 naar ${H.eur(wp(H, 2027))} in 2027, als het voornemen doorgaat (${H.src('isde_2027', 'RVO, wijzigingen 2027')}).</p>
<p>Daarom telt de datum van aankoop. Volgens het voornemen houdt u het bedrag van 2026 als u uiterlijk ${uiterlijk(H)} koopt, met een opdrachtbevestiging of getekende offerte uit 2026 als bewijs, en in 2027 laat installeren. De bonussen van 2027 krijgt u dan niet. Wat dat voor uw pomp betekent, rekent ${H.a('warmtepomp-kosten', 'de kosten van een warmtepomp')} uit. Het loket voor 2027 opent op ${opening27(H)}.</p>

<h2>Wat er in 2027 verandert, op een rij</h2>
<ul>
<li>Lucht-water- en hybride warmtepompen: ${H.eur(H.P.isde.warmtepomp['2027'].per_kw)} per kW in plaats van ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)}; in het rekenvoorbeeld van RVO blijft het startbedrag ${H.eur(H.P.isde.warmtepomp['2027'].start)}.</li>
<li>Bonus voor een A+++-label: ${H.eur(H.P.isde.warmtepomp['2027'].label_bonus)} in plaats van ${H.eur(H.P.isde.warmtepomp['2026'].label_bonus)}; nieuw is een bonus van ${H.eur(H.P.isde.warmtepomp['2027'].slim_bonus)} voor slimme aansturing.</li>
<li>HR++-glas: ${H.eur(H.P.isde.glas['2027'].hrpp)} per m²; triple glas in nieuwe kozijnen: ${H.eur(H.P.isde.glas['2027'].triple_nieuw)} per m².</li>
<li>De subsidie voor een elektrische kookvoorziening stopt.</li>
<li>Isolatie: RVO noemt geen wijziging.</li>
</ul>
<p>Dit is het voornemen zoals RVO het publiceert; de regeling zelf is nog niet vastgesteld. Op elke pagina staat bij de bedragen voor 2027 het woord voorlopig, met de datum waarop wij de bron hebben gecontroleerd.</p>

<h2>Warm water</h2>
<p>Een gemiddeld huishouden gebruikt volgens Milieu Centraal ${H.num(H.P.mc.warmwater_m3)} m³ gas per jaar voor warm water. Een hybride warmtepomp laat dat meestal aan de cv-ketel over. Wie ook daar van het gas af wil, kijkt naar een ${H.a('warmtepompboiler', 'warmtepompboiler')}: het subsidiebedrag staat per model in de Meldcodelijst, en de rekenhulp zet uw gasrekening voor warm water naast het stroomverbruik van het model.</p>


<h2>Is uw huis klaar voor een warmtepomp?</h2>
<p>Een volledig elektrische warmtepomp werkt zuinig in een huis dat de warmte vasthoudt. Milieu Centraal geeft een toets per bouwjaar: huizen vanaf 2001 zijn meestal klaar, huizen van 1993 tot 2000 als er HR++-glas is, oudere huizen alleen na isolatie van dak, spouw, vloer en glas. Is het huis nog niet zover, dan is een ${H.a('hybride-warmtepomp', 'hybride warmtepomp')} naast de cv-ketel een tussenstap: Milieu Centraal noemt voor een hoekwoning met redelijke isolatie een besparing van ${H.eur(H.P.mc.hybride.tabel.hoek.redelijk[4])} per jaar. De toets voor uw huis staat op ${H.a('warmtepomp', 'is mijn huis klaar')}.</p>

<h2>Een rekenvoorbeeld: drie maatregelen in één huis</h2>
<p>Neem ons voorbeeldhuis, een hoekwoning uit 1975 die ${H.num(V(H).gas)} m³ gas per jaar stookt. De eigenaar laat eerst ${H.num(V(H).spouw_m2)} m² spouwmuur vullen en daarna ${H.num(V(H).vloer_m2)} m² vloer isoleren, binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden. Omdat het twee maatregelen zijn, krijgt hij voor allebei het dubbele basisbedrag: ${H.eur(vb(H).spouw)} voor de spouw en ${H.eur(vb(H).vloer)} voor de vloer. Daarna komt er een hybride warmtepomp van ${H.num(H.P.mc.hybride.kw)} kW bij, met ${H.eur(vb(H).isdeWp)} ISDE in 2026.</p>
<p>Met de gemiddelde prijzen van Milieu Centraal, ${H.eur(vb(H).kSpouw)} voor de spouw, ${H.eur(vb(H).kVloer)} voor de vloer en ${H.eur(vb(H).kWp)} voor de hybride, kost dat samen netto ${H.eur(vb(H).netto)}. De besparing schatten we op ongeveer ${H.eur(vb(H).besparing)} per jaar: de bedragen van Milieu Centraal voor spouw en vloer, plus de hybride bij het verbruik van dit huis. Dat is een benadering, want na het isoleren is er minder gas over dat de hybride kan besparen. Uw eigen offertes maken het precies: vul ze in op elke pagina en de rekenhulp onthoudt de prijs, ook als u later terugkomt om een tweede offerte te vergelijken.</p>

<h2>Volledig elektrisch of hybride: de prijzen</h2>
<p>Milieu Centraal noemt voor een volledig elektrische lucht-water-warmtepomp van ${H.num(H.P.mc.volledig.lucht_kw)} kW gemiddeld ${H.eur(H.P.mc.volledig.lucht_prijs)}, met ${H.eur(H.P.mc.volledig.lucht_subsidie)} subsidie, en voor een bodemwarmtepomp van ${H.num(H.P.mc.volledig.bodem_kw)} kW ${H.eur(H.P.mc.volledig.bodem_prijs)}, met ${H.eur(H.P.mc.volledig.bodem_subsidie)} subsidie. Nieuwe lagetemperatuurradiatoren kosten rond ${H.eur(H.P.mc.volledig.radiatoren)} extra. Een hybride kost ${H.eur(H.P.mc.hybride.prijs)} naast een goede cv-ketel, of ${H.eur(H.P.mc.hybride.prijs_nieuwe_ketel)} met een nieuwe ketel (${H.src('mc_volledig', 'Milieu Centraal')}). Het verschil in prijs is groot, maar het verschil in besparing ook: volledig elektrisch laat ook het vastrecht voor gas vallen als u elektrisch kookt.</p>


<h2>Isolatie: de bedragen per m²</h2>
${tabelIso(H)}
<p>Voor isolatie die in 2025 of later is uitgevoerd, verdubbelt het basisbedrag als u meer dan één isolatiemaatregel uitvoert, of isolatie combineert met een warmtepomp, een zonneboiler of een aansluiting op een warmtenet, binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden (${H.src('isde_iso', 'RVO, isolatie')}). De bonus voor biobased materiaal verdubbelt niet. Per type isolatie krijgt u maar één keer subsidie: vloer en bodem boven elkaar, of dak en zoldervloer in dezelfde ruimte, leveren er één op. Een uitbreiding zoals een aanbouw of een nieuwe dakkapel telt niet mee. Voor 2027 noemt RVO geen wijziging in de bedragen voor isolatie.</p>

<h2>Welke maatregel eerst?</h2>
${rangTabel(H)}
<p>Deel de netto prijs door wat u per jaar aan gas bespaart, en u ziet hoe snel een maatregel zich terugbetaalt. In een gemiddelde hoekwoning komt ${NAAM[rang(H)[0].m][0]} dan bovenaan, gevolgd door ${NAAM[rang(H)[1].m][0]}. Gevelisolatie aan de buitenkant en triple glas met nieuwe kozijnen besparen ook, maar kosten zoveel dat ze zich pas na lange tijd terugverdienen, tenzij u toch moet renoveren. De volgorde voor uw eigen woningtype en gasprijs staat op ${H.a('isolatie', 'welke isolatie eerst')} (${mcd(H, 'mc_spouw')}).</p>

<h2>Glas en kozijnen</h2>
<p>De ISDE voor glas is een bedrag per m² glas, voor ${H.num(H.P.isde.glas.min)} tot ${H.num(H.P.isde.glas.max)} m². In 2026 is dat ${H.eur(H.P.isde.glas['2026'].hrpp)} per m² voor HR++ in een bestaand kozijn en ${H.eur(H.P.isde.glas['2026'].triple_nieuw)} per m² voor triple glas in een nieuw isolerend kozijn. Voor 2027 kondigt RVO ${H.eur(H.P.isde.glas['2027'].hrpp)} en ${H.eur(H.P.isde.glas['2027'].triple_nieuw)} aan: meer voor HR++, ongeveer de helft voor triple. Voor triple of vacuümglas met nieuwe kozijnen geldt ook hier de overgangsregel bij aankoop uiterlijk ${uiterlijk(H)}. Isolerende panelen en deuren tellen alleen samen met isolerend glas. Zie ${H.a('kozijnen-vervangen', 'glas en kozijnen')}.</p>

<h2>Btw op het werk</h2>
<p>Voor het aanbrengen van isolatie aan vloeren, muren en daken van woningen ouder dan ${H.num(H.P.btw.woning_min_jaren)} jaar rekent de aannemer ${H.pct(H.P.btw.laag, 0)} btw over de arbeid. Het materiaal valt onder het algemene tarief van ${H.pct(H.P.btw.algemeen, 0)}, net als een warmtepomp, een laadpaal of een dakkapel (${H.src('btw_isolatie', 'Belastingdienst')}). Kijk of uw offerte arbeid en materiaal apart vermeldt. Staat er één btw-bedrag over het geheel, vraag dan na welk tarief op welk deel is toegepast: bij isolatie kan dat honderden euro’s schelen, en de rekenhulpen op deze site laten zien hoeveel btw er in uw offerte zit.</p>

<h2>Verbouwen: dakkapel, laadpaal, energielabel</h2>
<p>Wie verduurzaamt, verbouwt vaak ook. Een ${H.a('dakkapel', 'dakkapel')} op het achterdakvlak mag zonder vergunning als hij aan de maten uit het Besluit bouwwerken leefomgeving voldoet; voor de kosten telt u uw offerte en de leges van uw gemeente op. Een ${H.a('laadpaal-thuis', 'laadpaal')} laadt op een gewone aansluiting met ${H.num(H.P.mc.laadpaal.kw_1x25, 1)} kW; plaatsen kost volgens Milieu Centraal zo’n ${H.eur(H.P.mc.laadpaal.min)} tot ${H.eur(H.P.mc.laadpaal.max)}. En bij verkoop, verhuur of een grote renovatie heeft u een ${H.a('energielabel-aanvragen', 'energielabel')} nodig, dat ${H.num(H.P.energielabel.geldig_jaren)} jaar geldig is.</p>

<h2>Stappen en termijnen</h2>
<p>Vraag de ISDE aan na de uitvoering en binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden, met de factuur en het betalingsbewijs. Een warmtepomp wordt door een installatiebedrijf geplaatst en moet nieuw zijn; het bedrag van de meeste modellen staat in de Meldcodelijst; isolatie moet door een bouw- of isolatiebedrijf worden aangebracht. De woning moet gebouwd zijn vóór ${H.date(H.P.isde.bouwjaar_voor)}. Plan twee maatregelen binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden en bewaar de facturen met de datum van uitvoering. Combinaties rekent u na op ${H.a('isde-subsidie', 'ISDE voor een combinatie')}.</p>`,
  faqs: (H) => [
    { q: 'Zijn de bedragen voor 2027 al zeker?', a: `Nee. RVO publiceert ze als voorgenomen wijzigingen; de regeling voor 2027 is nog niet vastgesteld. Wij tonen ze daarom steeds als voorlopig, met de datum waarop wij de pagina van RVO hebben gecontroleerd. Zodra de definitieve regeling verschijnt, passen wij de bedragen aan.` },
    { q: 'Waarom gebruikt de rekenhulp de prijs van Milieu Centraal?', a: `Alleen als voorbeeld, zolang u nog geen offerte heeft. Milieu Centraal publiceert gemiddelden per woningtype voor isolatie, glas en warmtepompen. Vervang het bedrag door de prijs uit uw offerte: de rekenhulp onthoudt die en gebruikt hem op de andere pagina’s.` },
    { q: 'Krijg ik de ISDE als ik mijn huis net heb gekocht?', a: `Ja, als u eigenaar bent en zelf in de woning woont, en de woning vóór ${H.date(H.P.isde.bouwjaar_voor)} is gebouwd. Het moment van aankoop van de woning doet er niet toe; wel de datum waarop de maatregel is uitgevoerd en die waarop u de aanvraag indient.` },
    { q: 'Wat als het ISDE-budget op is?', a: `RVO houdt op zijn website de stand van het budget bij. Wat er gebeurt als het opraakt, hebben wij daar niet gelezen; daarover beweren wij dus niets. Vraag in elk geval aan zodra de maatregel is uitgevoerd en betaald, en wacht niet tot het einde van de termijn van ${H.num(H.P.isde.aanvraag_maanden)} maanden.` },
    { q: 'Geeft deze site advies over welke installateur ik kies?', a: `Nee. Wij zijn geen installateur en krijgen geen provisie. Wij helpen u offertes te vergelijken: wat ze netto kosten na ISDE, hoeveel btw erin zit en hoe snel ze zich terugverdienen. Vraag altijd twee of drie offertes voor hetzelfde werk.` },
    { q: 'Hoe vaak worden de bedragen bijgewerkt?', a: `Wanneer RVO, Milieu Centraal of de Belastingdienst iets wijzigt dat wij gebruiken. Bij elke bron staat de datum waarop wij die hebben gelezen. Voor 2027 controleren wij de pagina van RVO opnieuw zodra de definitieve regeling is gepubliceerd, en passen wij de rekenhulpen aan.` },
  ],
};

const enText: PageText = {
  slug: '',
  nav: 'Home',
  card: '',
  title: 'Home energy upgrades 2026: Dutch net prices after ISDE',
  description: 'What do home energy upgrades cost net in the Netherlands? Heat pump, insulation and glazing net of the ISDE grant in 2026 and under the plan for 2027.',
  h1: 'Home energy upgrades: what do they cost net, in 2026 and in 2027?',
  intro: 'What do home energy upgrades cost? Choose an upgrade, enter its output or area and the price in your quote. You see the ISDE grant and the net price if installed in 2026, and what the plan of the government agency RVO for 2027 means.',
  resume: (H) => `Making a Dutch home more energy-efficient costs money, but the government pays part back through the ISDE, the investment grant for sustainable energy and energy saving run by the Netherlands Enterprise Agency RVO. For a hybrid or air-to-water heat pump that is, in 2026, a base amount of ${H.eur(H.P.isde.warmtepomp['2026'].start)} plus ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)} per kW: ${H.eur(wp(H, 2026))} for a ${H.num(H.P.mc.hybride.kw)} kW pump. For insulation it is a fixed amount per m², which doubles if you carry out a second measure within ${H.num(H.P.isde.aanvraag_maanden)} months. For 2027 RVO has announced changes: less per kW for air-to-water heat pumps, ${H.eur(H.P.isde.warmtepomp['2027'].per_kw)} instead of ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)}, and a lower grant for triple glazing. Those amounts are ${vl(H)}. If you buy by ${uiterlijk(H)} and have it installed in 2027, the plan lets you keep the 2026 amount. This site works with the price in your own quote; where you do not have one yet, Milieu Centraal’s average is filled in, with the date of the source. We do not make up prices.`,
  body: (H) => `<h2>How this site prices home energy upgrades</h2>
<p>Each page answers one question with one calculator. Grant amounts come from RVO, which runs the ISDE. Average costs and savings come from Milieu Centraal, the independent, government-funded energy advice centre. VAT rules come from the Dutch Tax Administration, the dormer rules from IPLO, the government’s information point for the Environment and Planning Act. Every amount carries the date we read the source, listed at the foot of the page.</p>
<p>What we do not do: invent a price for your house. A quote depends on your house, your installer and the moment. For work with no reliable average, such as a dormer or a heat-pump water heater, the price field stays empty until you fill it in. The example on every page is always the same house: ${H.P.exemple.description.en.replace(/^Example: /, 'an ')}.</p>

<h2>The ISDE grant for heat pumps, in 2026 and in 2027</h2>
${tabelWp(H)}
<p>For air-to-water and hybrid heat pumps RVO uses a formula: a base amount plus an amount per kW of thermal output, with a bonus if the pump has an A+++ label. Your model’s amount is on RVO’s heat pump list (Meldcodelijst); the calculator follows the formula. For 2027 RVO announces a lower per-kW amount, a higher A+++ bonus and a new bonus for smart control. Every heat pump gets at least ${H.eur(H.P.isde.warmtepomp.minimum)}. For a ${H.num(H.P.mc.hybride.kw)} kW pump without bonuses, the grant thus goes from ${H.eur(wp(H, 2026))} in 2026 to ${H.eur(wp(H, 2027))} in 2027, if the plan goes ahead (${H.src('isde_2027', 'RVO, changes for 2027')}).</p>
<p>That is why the purchase date matters. Under the plan you keep the 2026 amount if you buy by ${uiterlijk(H)}, with an order confirmation or signed quote from 2026 as proof, and have it installed in 2027. You then miss the 2027 bonuses. What this means for your pump is worked out on ${H.a('warmtepomp-kosten', 'heat pump cost')}. Applications for 2027 open on ${opening27(H)}.</p>

<h2>What changes in 2027, at a glance</h2>
<ul>
<li>Air-to-water and hybrid heat pumps: ${H.eur(H.P.isde.warmtepomp['2027'].per_kw)} per kW instead of ${H.eur(H.P.isde.warmtepomp['2026'].per_kw)}; in RVO’s worked example the base amount stays at ${H.eur(H.P.isde.warmtepomp['2027'].start)}.</li>
<li>A+++ label bonus: ${H.eur(H.P.isde.warmtepomp['2027'].label_bonus)} instead of ${H.eur(H.P.isde.warmtepomp['2026'].label_bonus)}; new is a ${H.eur(H.P.isde.warmtepomp['2027'].slim_bonus)} bonus for smart control.</li>
<li>HR++ glass: ${H.eur(H.P.isde.glas['2027'].hrpp)} per m²; triple glass in new frames: ${H.eur(H.P.isde.glas['2027'].triple_nieuw)} per m².</li>
<li>The grant for electric cooking ends.</li>
<li>Insulation: RVO lists no change.</li>
</ul>
<p>This is the plan as RVO publishes it; the rules themselves have not been adopted. On every page the 2027 amounts carry the word provisional, with the date we checked the source.</p>

<h2>Hot water</h2>
<p>An average household uses ${H.num(H.P.mc.warmwater_m3)} m³ of gas a year for hot water, according to Milieu Centraal. A hybrid heat pump usually leaves that to the gas boiler. To take it off gas too, look at a ${H.a('warmtepompboiler', 'heat-pump water heater')}: the grant per model is on RVO’s list, and the calculator sets your gas bill for hot water against the model’s electricity use.</p>


<h2>Is your house ready for a heat pump?</h2>
<p>An all-electric heat pump runs efficiently in a house that holds its heat. Milieu Centraal gives a check by build year: houses from 2001 are usually ready, houses from 1993 to 2000 if they have HR++ glazing, older houses only after insulating roof, cavity wall, floor and glazing. If the house is not there yet, a ${H.a('hybride-warmtepomp', 'hybrid heat pump')} next to the gas boiler is a step in between: for an end-of-terrace house with fair insulation, Milieu Centraal gives a saving of ${H.eur(H.P.mc.hybride.tabel.hoek.redelijk[4])} a year. The check for your house is on ${H.a('warmtepomp', 'is my house ready')}.</p>

<h2>A worked example: three measures in one house</h2>
<p>Take our example house, an end-of-terrace house from 1975 burning ${H.num(V(H).gas)} m³ of gas a year. The owner first has ${H.num(V(H).spouw_m2)} m² of cavity wall filled and then ${H.num(V(H).vloer_m2)} m² of floor insulated, within ${H.num(H.P.isde.aanvraag_maanden)} months. As these are two measures, both get double the base amount: ${H.eur(vb(H).spouw)} for the cavity and ${H.eur(vb(H).vloer)} for the floor. Then a ${H.num(H.P.mc.hybride.kw)} kW hybrid heat pump follows, with ${H.eur(vb(H).isdeWp)} in ISDE grant in 2026.</p>
<p>At Milieu Centraal’s average prices, ${H.eur(vb(H).kSpouw)} for the cavity, ${H.eur(vb(H).kVloer)} for the floor and ${H.eur(vb(H).kWp)} for the hybrid, that comes to ${H.eur(vb(H).netto)} net. We put the saving at about ${H.eur(vb(H).besparing)} a year: Milieu Centraal’s figures for cavity and floor, plus the hybrid at this house’s gas use. That is an approximation, because after insulating there is less gas left for the hybrid to save. Your own quotes make it exact: enter them on each page and the calculator remembers the price.</p>

<h2>All-electric or hybrid: the prices</h2>
<p>Milieu Centraal gives an average of ${H.eur(H.P.mc.volledig.lucht_prijs)} for an all-electric ${H.num(H.P.mc.volledig.lucht_kw)} kW air-to-water heat pump, with ${H.eur(H.P.mc.volledig.lucht_subsidie)} in grant, and ${H.eur(H.P.mc.volledig.bodem_prijs)} for a ${H.num(H.P.mc.volledig.bodem_kw)} kW ground-source heat pump, with ${H.eur(H.P.mc.volledig.bodem_subsidie)} in grant. New low-temperature radiators add about ${H.eur(H.P.mc.volledig.radiatoren)}. A hybrid costs ${H.eur(H.P.mc.hybride.prijs)} next to a good gas boiler, or ${H.eur(H.P.mc.hybride.prijs_nieuwe_ketel)} with a new boiler (${H.src('mc_volledig', 'Milieu Centraal')}). The price gap is large, and so is the gap in savings: all-electric also drops the fixed gas charge if you cook electrically.</p>


<h2>Insulation: the amounts per m²</h2>
${tabelIso(H)}
<p>For insulation done in 2025 or later, the base amount doubles if you carry out more than one insulation measure, or combine insulation with a heat pump, a solar water heater or a district heating connection, within ${H.num(H.P.isde.aanvraag_maanden)} months (${H.src('isde_iso', 'RVO, insulation')}). The bio-based bonus is not doubled. You get the grant only once per type of insulation: floor and crawl-space ground stacked, or roof and attic floor in the same space, earn one. An extension such as an added room or a new dormer does not count. For 2027 RVO lists no change in the insulation amounts.</p>

<h2>Which measure first?</h2>
${rangTabel(H)}
<p>Divide the net price by what you save on gas each year, and you see how fast a measure pays for itself. In an average end-of-terrace house the ${NAAM[rang(H)[0].m][1]} comes first, followed by the ${NAAM[rang(H)[1].m][1]}. External facade insulation and triple glazing with new frames also save gas, but cost so much that they take a long time to pay back, unless you have to renovate anyway. The order for your own type of house and gas price is on ${H.a('isolatie', 'which insulation first')} (${mcd(H, 'mc_spouw')}).</p>

<h2>Glazing and frames</h2>
<p>The ISDE grant for glazing is an amount per m² of glass, for ${H.num(H.P.isde.glas.min)} to ${H.num(H.P.isde.glas.max)} m². In 2026 that is ${H.eur(H.P.isde.glas['2026'].hrpp)} per m² for HR++ in an existing frame and ${H.eur(H.P.isde.glas['2026'].triple_nieuw)} per m² for triple glass in a new insulating frame. For 2027 RVO announces ${H.eur(H.P.isde.glas['2027'].hrpp)} and ${H.eur(H.P.isde.glas['2027'].triple_nieuw)}: more for HR++, about half for triple. For triple or vacuum glazing with new frames, the transition rule for buying by ${uiterlijk(H)} applies here too. Insulating panels and doors only count together with insulating glass. See ${H.a('kozijnen-vervangen', 'glazing and frames')}.</p>

<h2>VAT on the work</h2>
<p>For fitting insulation to floors, walls and roofs of homes more than ${H.num(H.P.btw.woning_min_jaren)} years old, the contractor charges ${H.pct(H.P.btw.laag, 0)} VAT on the labour. The material is taxed at the standard ${H.pct(H.P.btw.algemeen, 0)} rate, as are a heat pump, a charger or a dormer (${H.src('btw_isolatie', 'Dutch Tax Administration')}). Check whether your quote lists labour and material separately.</p>

<h2>Building work: dormer, charger, energy label</h2>
<p>Upgrading often goes with building work. A ${H.a('dakkapel', 'dormer')} on the rear roof needs no permit if it meets the limits in the national building rules; for its cost you add your quote and your council’s fee. A ${H.a('laadpaal-thuis', 'home charger')} charges at ${H.num(H.P.mc.laadpaal.kw_1x25, 1)} kW on an ordinary connection; fitting one costs about ${H.eur(H.P.mc.laadpaal.min)} to ${H.eur(H.P.mc.laadpaal.max)} according to Milieu Centraal. And on sale, letting or a major renovation you need an ${H.a('energielabel-aanvragen', 'energy label')}, valid for ${H.num(H.P.energielabel.geldig_jaren)} years.</p>

<h2>Steps and deadlines</h2>
<p>Apply for the ISDE grant after the work and within ${H.num(H.P.isde.aanvraag_maanden)} months, with the invoice and proof of payment. A heat pump must be new and fitted by an installation company; the amount for most models is on RVO’s list; insulation must be fitted by a building or insulation company. The house must have been built before ${H.date(H.P.isde.bouwjaar_voor)}. Plan two measures within ${H.num(H.P.isde.aanvraag_maanden)} months and keep the invoices with the date of the work. Check combinations on ${H.a('isde-subsidie', 'ISDE for a combination')}.</p>`,
  faqs: (H) => [
    { q: 'Are the 2027 amounts certain?', a: `No. RVO publishes them as planned changes; the 2027 rules have not been adopted. So we always show them as provisional, with the date we checked RVO’s page. As soon as the final rules appear, we update the amounts on every page of this site.` },
    { q: 'Why does the calculator use Milieu Centraal’s price?', a: `Only as an example, while you do not have a quote yet. Milieu Centraal publishes averages by type of house for insulation, glazing and heat pumps. Replace the amount with the price in your quote: the calculator remembers it and uses it on the other pages.` },
    { q: 'Can I get the ISDE grant if I have just bought my house?', a: `Yes, if you own it and live in it yourself, and it was built before ${H.date(H.P.isde.bouwjaar_voor)}. When you bought the house does not matter; what matters is the date the measure was carried out and the date you send in your application to RVO, within the window.` },
    { q: 'What if the ISDE budget runs out?', a: `RVO keeps the state of the budget on its website. We have not read there what happens if it runs out, so we make no claim about it. In any case, apply as soon as the work is done and paid, rather than waiting until the end of the ${H.num(H.P.isde.aanvraag_maanden)}-month window to send it in.` },
    { q: 'Does this site recommend installers?', a: `No. We are not an installer and take no commission. We help you compare quotes: what they cost net of the ISDE grant, how much VAT they contain and how fast they pay back. Always get two or three quotes for the same work, with the same sizes.` },
    { q: 'How often are the amounts updated?', a: `Whenever RVO, Milieu Centraal or the Dutch Tax Administration changes something we use. Each source shows the date we read it. For 2027 we will check RVO’s page again as soon as the final rules are published, and update the calculators.` },
  ],
};

export const HOME: { nl: PageText; en: PageText; sources: SourceKey[] } = {
  nl: nlText,
  en: enText,
  sources: ['isde_wp', 'isde_iso', 'isde_2026', 'isde_2027', 'meldcode_hybride', 'mc_spouw', 'mc_dak', 'mc_vloer', 'mc_glas', 'mc_gevel', 'mc_hybride', 'mc_volledig', 'mc_laden', 'btw_isolatie', 'btw_tarieven', 'iplo_dakkapel', 'rvo_label'],
};
