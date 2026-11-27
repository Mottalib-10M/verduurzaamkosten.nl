import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelMC, mcd, vl } from './_gemeen';

const I = (H: Helpers) => H.P.isde.isolatie.spouw;
const vb = (H: Helpers, dubbel = false) => H.M.isdeIsolatie('spouw', H.P.exemple.valeurs.spouw_m2, { dubbel });

export default defineGuide({
  id: 'spouwmuurisolatie',
  group: 'isolatie',
  order: 11,
  mini: 'spouw',
  miniHref: 'isde-subsidie',
  tool: 'mini',
  related: ['isolatie', 'gevelisolatie', 'isde-subsidie', 'warmtepomp'],
  sources: ['mc_spouw', 'isde_iso', 'btw_isolatie', 'isde_2027', 'stcrt_isde_2027'],
  nl: {
    slug: 'spouwmuurisolatie',
    nav: 'Spouwmuurisolatie',
    card: 'Netto prijs voor uw m² gevel, met ISDE en besparing.',
    title: 'Spouwmuurisolatie 2026: netto kosten na ISDE per m²',
    description: 'Spouwmuurisolatie: wat uw offerte netto kost na ISDE voor uw m² gevel, met het dubbele bedrag bij een tweede maatregel, de btw-regel en de gasbesparing.',
    h1: 'Spouwmuurisolatie: wat kost uw spouw netto?',
    intro: 'Spouwmuurisolatie netto. Vul de te isoleren m² en de prijs uit uw offerte in. U ziet de ISDE-subsidie, de netto prijs, de gasbesparing van Milieu Centraal voor uw woningtype en de terugverdientijd.',
    resume: (H) => `Voor spouwmuurisolatie geeft de ISDE ${H.eur(I(H).per_m2, 2)} per m², voor minimaal ${H.num(I(H).min)} en maximaal ${H.num(I(H).max)} m² muur, als het nieuwe materiaal een Rd-waarde van minstens ${H.num(I(H).rd, 1)} haalt. Voert u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden nog een isolatiemaatregel uit of neemt u een warmtepomp, dan wordt dat ${H.eur(I(H).per_m2 * H.P.isde.isolatie.factor_dubbel, 2)} per m². Met biobased materiaal komt er ${H.eur(I(H).bio, 2)} per m² bij, die niet verdubbelt. <!--ex-->Voor ${H.num(H.P.exemple.valeurs.spouw_m2)} m² is de ISDE dus ${H.eur(vb(H).bedrag, 2)}, of ${H.eur(vb(H, true).bedrag, 2)} met een tweede maatregel.<!--/ex--> Milieu Centraal noemt voor een hoekwoning gemiddeld ${H.eur(H.M.mc('spouw', 'hoek').kosten)} aan kosten en ${H.num(H.M.mc('spouw', 'hoek').m3)} m³ gas minder per jaar. De arbeid voor het aanbrengen valt onder het btw-tarief van ${H.pct(H.P.btw.laag, 0)} bij een woning van meer dan ${H.num(H.P.btw.woning_min_jaren)} jaar oud; het materiaal onder ${H.pct(H.P.btw.algemeen, 0)}. Sinds ${H.date(H.P.isde.isolatie.uf_schuim_uit)} krijgt UF-schuim geen subsidie meer.`,
    body: (H) => `<h2>Gemiddelden per woningtype</h2>
${tabelMC(H, 'spouw')}
<p>Bron: ${H.src('mc_spouw', 'Milieu Centraal, spouwmuurisolatie')} (${mcd(H, 'mc_spouw')}). Let op: in de tekst van die pagina staat voor een hoekwoning “zo’n ${H.eur(H.P.mc.spouw_tekst_hoek)} per jaar”, in de tabel ${H.eur(H.M.mc('spouw', 'hoek').eur)}. Wij gebruiken de tabel.</p>
<h2>De btw op uw factuur</h2>
<p>Volgens de ${H.src('btw_isolatie', 'Belastingdienst')} geldt het lage tarief voor “de arbeidskosten voor het aanbrengen van het isolatiemateriaal aan vloeren, muren en daken” van woningen ouder dan ${H.num(H.P.btw.woning_min_jaren)} jaar. Het materiaal zelf valt onder ${H.pct(H.P.btw.algemeen, 0)}, net als voorbereidend werk. Een factuur met één btw-bedrag over het geheel verdient een vraag aan de aannemer.</p>
<h2>Spouwmuurisolatie in 2027</h2>
<p>Voor werk vanaf 1 januari 2027 wordt de ISDE ${H.eur(H.P.isde.isolatie.spouw.per_m2_2027, 2)} per m² in plaats van ${H.eur(I(H).per_m2, 2)}; dat bedrag is ${vl(H)}. Het verschil betaalt een deel van de nestkastjes: volgens ${H.src('isde_2027', 'RVO')} zitten beschermde dieren zoals vleermuizen vaak in spouwmuren, en moet u daarom nestkastjes laten plaatsen. Hier telt de datum van het werk, niet die van de offerte.</p>
<h2>Is uw spouw geschikt?</h2>
<p>De spouw moet leeg genoeg en droog zijn, en de buitenmuur in goede staat. Meestal boort een bedrijf gaatjes in de voegen en blaast het materiaal in. Is er geen spouw, of is hij te smal, dan kijkt u naar ${H.a('gevelisolatie', 'isolatie aan de buiten- of binnenkant')}.</p>`,
    faqs: (H) => [
      { q: 'Welk materiaal krijgt de biobased bonus?', a: `Materiaal uit plantaardige of dierlijke grondstoffen, zoals vlas, hennep of houtvezel. Welk product als biobased telt, bepaalt RVO. De bonus is ${H.eur(I(H).bio, 2)} per m² voor spouwmuren en wordt niet verdubbeld bij een tweede maatregel. Vraag uw isolatiebedrijf welk product het gebruikt.` },
      { q: 'Wat als mijn muur kleiner is dan het minimum?', a: `Dan krijgt u voor de spouw geen ISDE: het minimum is ${H.num(I(H).min)} m². Bij een tussenwoning met een smalle voorgevel en achtergevel komt u daar meestal wel boven. Ramen en deuren tellen niet mee in de oppervlakte, alleen de muur die wordt gevuld.` },
      { q: 'Loont het ook voor een tussenwoning?', a: `Ja, al is de besparing kleiner. Een tussenwoning heeft alleen een voor- en achtergevel. Milieu Centraal noemt ${H.eur(H.M.mc('spouw', 'tussen').kosten)} aan kosten, ${H.eur(H.M.mc('spouw', 'tussen').subsidie)} subsidie en ${H.num(H.M.mc('spouw', 'tussen').m3)} m³ gas minder per jaar. Bij ${H.eur(H.P.mc.gasprijs, 2)} per m³ is de netto prijs dan in een paar jaar terugverdiend.` },
      { q: 'Kan ik met spouwmuurisolatie de dubbele ISDE halen voor mijn vloer?', a: `Ja. Voert u binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de spouw ook vloerisolatie uit, dan verdubbelt het basisbedrag van allebei. Vraag beide aan, elk binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden na de uitvoering, met de factuur waarop de datum staat. De biobased bonus telt niet dubbel, en een warmtepomp telt ook als tweede maatregel.` },
    ],
  },
  en: {
    slug: 'cavity-wall-insulation',
    nav: 'Cavity wall insulation',
    card: 'Net price for your m² of wall, with ISDE and the saving.',
    title: 'Cavity wall insulation 2026: Dutch cost after ISDE grant',
    description: 'Cavity wall insulation in the Netherlands: your quote net of the ISDE grant for your m², the double rate with a second measure, the VAT rule and the gas saving.',
    h1: 'Cavity wall insulation: what does your cavity cost net?',
    intro: 'Cavity wall insulation, net. Enter the m² to insulate and the price in your quote. You see the ISDE grant, the net price, Milieu Centraal’s gas saving for your type of house and the payback time.',
    resume: (H) => `For cavity wall insulation (spouwmuurisolatie) the Dutch ISDE grant pays ${H.eur(I(H).per_m2, 2)} per m², for at least ${H.num(I(H).min)} and at most ${H.num(I(H).max)} m² of wall, if the new material reaches an Rd value of ${H.num(I(H).rd, 1)} or more. Carry out another insulation measure within ${H.num(H.P.isde.aanvraag_maanden)} months, or install a heat pump, and that becomes ${H.eur(I(H).per_m2 * H.P.isde.isolatie.factor_dubbel, 2)} per m². Bio-based material adds ${H.eur(I(H).bio, 2)} per m², which is not doubled. <!--ex-->For ${H.num(H.P.exemple.valeurs.spouw_m2)} m² the grant is therefore ${H.eur(vb(H).bedrag, 2)}, or ${H.eur(vb(H, true).bedrag, 2)} with a second measure.<!--/ex--> Milieu Centraal, the government-funded energy advice centre, gives an average cost of ${H.eur(H.M.mc('spouw', 'hoek').kosten)} for an end-of-terrace house and ${H.num(H.M.mc('spouw', 'hoek').m3)} m³ less gas a year. The labour for fitting it is taxed at the ${H.pct(H.P.btw.laag, 0)} VAT rate in a home over ${H.num(H.P.btw.woning_min_jaren)} years old; the material at ${H.pct(H.P.btw.algemeen, 0)}. Since ${H.date(H.P.isde.isolatie.uf_schuim_uit)} UF foam no longer gets a grant.`,
    body: (H) => `<h2>Cavity wall insulation averages by type of house</h2>
${tabelMC(H, 'spouw')}
<p>Source: ${H.src('mc_spouw', 'Milieu Centraal, cavity wall insulation')} (${mcd(H, 'mc_spouw')}). Note: the text of that page gives “about ${H.eur(H.P.mc.spouw_tekst_hoek)} a year” for an end-of-terrace house, the table ${H.eur(H.M.mc('spouw', 'hoek').eur)}. We use the table.</p>
<h2>The VAT on your invoice</h2>
<p>According to the ${H.src('btw_isolatie', 'Dutch Tax Administration')}, the reduced rate covers the labour for fitting insulation material to floors, walls and roofs of homes more than ${H.num(H.P.btw.woning_min_jaren)} years old. The material itself is taxed at ${H.pct(H.P.btw.algemeen, 0)}, as is preparatory work. An invoice with a single VAT amount over everything deserves a question to the contractor.</p>
<h2>Cavity wall insulation in 2027</h2>
<p>For work done from 1 January 2027 the ISDE grant becomes ${H.eur(H.P.isde.isolatie.spouw.per_m2_2027, 2)} per m² instead of ${H.eur(I(H).per_m2, 2)}; that amount is ${vl(H)}. The difference pays part of the nest boxes: according to ${H.src('isde_2027', 'RVO')}, protected animals such as bats often live in cavity walls, so you must have nest boxes fitted. Here the date of the work counts, not the date of the quote.</p>
<h2>Is your cavity suitable?</h2>
<p>The cavity must be empty enough and dry, and the outer wall in good condition. Usually a company drills small holes in the mortar joints and blows the material in. If there is no cavity, or it is too narrow, look at ${H.a('gevelisolatie', 'insulating the outside or the inside')}.</p>`,
    faqs: (H) => [
      { q: 'Which material gets the bio-based bonus?', a: `Material from plant or animal sources, such as flax, hemp or wood fibre. RVO decides which products count as bio-based. The bonus is ${H.eur(I(H).bio, 2)} per m² for cavity walls and is not doubled with a second measure. Ask your insulation company which product it uses.` },
      { q: 'What if my wall is smaller than the minimum?', a: `Then the cavity gets no ISDE: the minimum is ${H.num(I(H).min)} m². A terraced house with a narrow front and back usually still clears it. Windows and doors do not count towards the area, only the stretch of wall that is actually filled.` },
      { q: 'Is it worth it for a terraced house?', a: `Yes, though the saving is smaller. A terraced house only has a front and a back wall. Milieu Centraal gives ${H.eur(H.M.mc('spouw', 'tussen').kosten)} in cost, ${H.eur(H.M.mc('spouw', 'tussen').subsidie)} in grant and ${H.num(H.M.mc('spouw', 'tussen').m3)} m³ less gas a year. At ${H.eur(H.P.mc.gasprijs, 2)} per m³ the net price is earned back within a few years.` },
      { q: 'Can cavity wall insulation get me the double ISDE rate for my floor?', a: `Yes. Have the floor insulated within ${H.num(H.P.isde.aanvraag_maanden)} months of the cavity and the base amount of both doubles. Apply for each within ${H.num(H.P.isde.aanvraag_maanden)} months of the work, with the dated invoice. The bio-based bonus is not doubled, and a heat pump also counts as the second measure.` },
    ],
  },
});
