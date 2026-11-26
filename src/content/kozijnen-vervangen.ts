import { defineGuide, type Helpers } from '../lib/guide-types';
import { tabelMC, mcd, vl, uiterlijk } from './_gemeen';

const G = (H: Helpers) => H.P.isde.glas;
const per = (H: Helpers) => H.P.mc.glas_m3_per_m2_vs_enkel;
const isdeTabel = (H: Helpers) => {
  const d = H.lang === 'nl';
  return H.table(
    d ? ['Glas', 'ISDE 2026 per m²', `ISDE 2027 per m² (${vl(H)})`] : ['Glazing', 'ISDE 2026 per m²', `ISDE 2027 per m² (${vl(H)})`],
    [[d ? 'HR++ in bestaand kozijn' : 'HR++ in existing frame', H.eur(G(H)[2026].hrpp), H.eur(G(H)[2027].hrpp)],
     [d ? 'Triple in nieuw isolerend kozijn' : 'Triple in new insulating frame', H.eur(G(H)[2026].triple_nieuw), H.eur(G(H)[2027].triple_nieuw)]],
    `RVO, ${H.date(H.P.sources.isde_2027.published)}`,
    ['l', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'kozijnen-vervangen',
  group: 'isolatie',
  order: 16,
  mini: 'glas',
  miniHref: 'isde-subsidie',
  tool: 'mini',
  related: ['isolatie', 'isde-subsidie', 'warmtepomp', 'dakisolatie'],
  sources: ['mc_glas', 'isde_iso', 'isde_2026', 'isde_2027'],
  nl: {
    slug: 'kozijnen-vervangen',
    nav: 'Glas en kozijnen',
    card: 'HR++ of triple: netto na ISDE, in 2026 of in 2027.',
    title: 'Kozijnen vervangen 2026: HR++ of triple, netto na ISDE',
    description: 'Kozijnen vervangen of alleen glas: HR++ in bestaande kozijnen of triple in nieuwe, netto na ISDE bij plaatsing in 2026 of 2027, met de overgangsregel.',
    h1: 'Glas en kozijnen: HR++ of triple, en wat kost het netto?',
    intro: 'Kozijnen vervangen of alleen het glas? Kies het glas, vul het glasoppervlak en de prijs uit uw offerte in. U ziet de ISDE-subsidie en de netto prijs bij plaatsing in 2026 en in 2027.',
    resume: (H) => `Bij glas geeft de ISDE een bedrag per m² glas, voor ${H.num(G(H).min)} tot ${H.num(G(H).max)} m². In 2026 is dat ${H.eur(G(H)[2026].hrpp)} per m² voor HR++-glas in een bestaand kozijn en ${H.eur(G(H)[2026].triple_nieuw)} per m² voor triple glas in een nieuw isolerend kozijn. Voor 2027 kondigt RVO ${H.eur(G(H)[2027].hrpp)} en ${H.eur(G(H)[2027].triple_nieuw)} per m² aan; die bedragen zijn ${vl(H)}. Wie triple met nieuwe kozijnen overweegt, ziet de subsidie dus ongeveer halveren, terwijl HR++ iets meer krijgt. Volgens het voornemen houdt u voor triple of vacuümglas met nieuwe kozijnen het bedrag van 2026 als u uiterlijk ${uiterlijk(H)} koopt en in 2027 laat plaatsen. Isolerende panelen en deuren krijgen alleen subsidie samen met HR++-, triple- of vacuümglas. Milieu Centraal noemt voor een hoekwoning die overal van dubbel glas naar HR++ gaat ${H.eur(H.M.mc('glas', 'hoek').kosten)} aan kosten en ${H.num(H.M.mc('glas', 'hoek').m3)} m³ gas minder per jaar; triple glas met nieuwe kozijnen kost daar ${H.eur(H.M.mc('triple', 'hoek').kosten)}.`,
    body: (H) => `<h2>ISDE per m² glas</h2>
${isdeTabel(H)}
<p>Bronnen: ${H.src('isde_iso')} en ${H.src('isde_2027')}. Het subsidiebedrag van 2027 is een aankondiging, geen vastgestelde regeling. RVO noemt bij glas wel een tweede aanvraag binnen ${H.num(H.P.isde.aanvraag_maanden)} maanden, maar geen verdubbeling; de rekenhulp verdubbelt daarom niet.</p>
<h2>HR++, per woningtype</h2>
${tabelMC(H, 'glas')}
<h2>Triple glas met nieuwe kozijnen, per woningtype</h2>
${tabelMC(H, 'triple')}
<p>Bron: ${H.src('mc_glas', 'Milieu Centraal, triple-, hr++- of vacuümglas')} (${mcd(H, 'mc_glas')}). Per m² raam bespaart triple of vacuümglas volgens Milieu Centraal ${H.num(per(H).triple)} m³ gas per jaar tegenover enkel glas, HR++ ${H.num(per(H).hrpp)} m³ en gewoon dubbel glas ${H.num(per(H).dubbel)} m³.</p>`,
    faqs: (H) => [
      { q: 'Moet ik nu kopen of wachten tot 2027?', a: `Voor triple glas met nieuwe kozijnen daalt de ISDE volgens het voornemen van ${H.eur(G(H)[2026].triple_nieuw)} naar ${H.eur(G(H)[2027].triple_nieuw)} per m². Kopen uiterlijk ${uiterlijk(H)} houdt het hogere bedrag vast, ook bij plaatsing in 2027. Voor HR++ stijgt het bedrag juist licht. De regeling voor 2027 is nog niet definitief.` },
      { q: 'Wat betekent kopen voor de overgangsregel?', a: `RVO noemt als bewijs bijvoorbeeld een kopie van de opdracht of opdrachtbevestiging uit 2026, of een getekende offerte. Bewaar die, samen met de factuur. De overgangsregel geldt voor triple of vacuümglas inclusief nieuwe kozijnen. Twijfelt u, vraag het na bij RVO voordat u tekent.` },
      { q: 'Is vacuümglas een alternatief voor triple?', a: `Vacuümglas is acht millimeter dik en past vaak in het bestaande kozijn, terwijl triple glas zevenendertig millimeter is en meestal een nieuw kozijn vraagt. Per m² bespaart het volgens Milieu Centraal evenveel als triple. Vraag uw leverancier welk ISDE-bedrag voor uw combinatie van glas en kozijn geldt.` },
      { q: 'Krijg ik subsidie voor een nieuwe voordeur?', a: `Alleen samen met isolerend glas. Isolerende panelen en deuren komen volgens RVO in aanmerking als ze samen met HR++-, triple- of vacuümglas worden geplaatst. Een losse voordeur zonder nieuw glas levert geen ISDE op. Het bedrag per m² staat in de voorwaarden van RVO.` },
    ],
  },
  en: {
    slug: 'window-replacement',
    nav: 'Glazing and frames',
    card: 'HR++ or triple: net after ISDE, in 2026 or in 2027.',
    title: 'Window replacement 2026: HR++ or triple glazing after ISDE',
    description: 'New windows in the Netherlands: HR++ in existing frames or triple in new ones, net of the ISDE grant if fitted in 2026 or 2027, with the transition rule.',
    h1: 'Window replacement: HR++ or triple glazing, and the net cost',
    intro: 'Window replacement or just new glass? Choose the glazing and enter the glass area and the price in your quote. You see the ISDE grant and the net price if fitted in 2026 and in 2027.',
    resume: (H) => `For glazing, the Dutch ISDE grant pays an amount per m² of glass, for ${H.num(G(H).min)} to ${H.num(G(H).max)} m². In 2026 that is ${H.eur(G(H)[2026].hrpp)} per m² for HR++ glass in an existing frame and ${H.eur(G(H)[2026].triple_nieuw)} per m² for triple glass in a new insulating frame. For 2027 RVO announces ${H.eur(G(H)[2027].hrpp)} and ${H.eur(G(H)[2027].triple_nieuw)} per m²; those amounts are ${vl(H)}. If you are weighing triple glass with new frames, the grant roughly halves, while HR++ gets a little more. Under the plan you keep the 2026 amount for triple or vacuum glazing with new frames if you buy by ${uiterlijk(H)} and have it fitted in 2027. Insulating panels and doors only qualify together with HR++, triple or vacuum glass. Milieu Centraal, the government-funded energy advice centre, gives an end-of-terrace house going from double glazing to HR++ throughout a cost of ${H.eur(H.M.mc('glas', 'hoek').kosten)} and ${H.num(H.M.mc('glas', 'hoek').m3)} m³ less gas a year; triple glass with new frames costs ${H.eur(H.M.mc('triple', 'hoek').kosten)} there.`,
    body: (H) => `<h2>ISDE per m² of glass for window replacement</h2>
${isdeTabel(H)}
<p>Sources: ${H.src('isde_iso')} and ${H.src('isde_2027')}. The 2027 amount is an announcement, not adopted rules. For glazing RVO mentions a second application within ${H.num(H.P.isde.aanvraag_maanden)} months but no doubling, so the calculator does not double.</p>
<h2>HR++, by type of house</h2>
${tabelMC(H, 'glas')}
<h2>Triple glass with new frames, by type of house</h2>
${tabelMC(H, 'triple')}
<p>Source: ${H.src('mc_glas', 'Milieu Centraal, triple, HR++ or vacuum glass')} (${mcd(H, 'mc_glas')}). Per m² of window, triple or vacuum glass saves ${H.num(per(H).triple)} m³ of gas a year against single glazing, HR++ ${H.num(per(H).hrpp)} m³ and ordinary double glazing ${H.num(per(H).dubbel)} m³, Milieu Centraal says.</p>`,
    faqs: (H) => [
      { q: 'Should I buy now or wait for 2027?', a: `For triple glass with new frames, the plan cuts the ISDE grant from ${H.eur(G(H)[2026].triple_nieuw)} to ${H.eur(G(H)[2027].triple_nieuw)} per m². Buying by ${uiterlijk(H)} locks in the higher amount, even if fitted in 2027. For HR++ the amount actually rises slightly. The 2027 rules are not final yet.` },
      { q: 'What counts as buying for the transition rule?', a: `As proof RVO mentions, for example, a copy of the order or order confirmation from 2026, or a signed quote. Keep it, with the invoice. The transition rule covers triple or vacuum glazing including new frames. If in doubt, check with RVO before you sign.` },
      { q: 'Is vacuum glass an alternative to triple?', a: `Vacuum glass is eight millimetres thick and often fits the existing frame, while triple glass is thirty-seven millimetres and usually needs a new frame. Per m² it saves as much as triple, according to Milieu Centraal. Ask your supplier which ISDE amount applies to your glass and frame.` },
      { q: 'Do I get a grant for a new front door?', a: `Only together with insulating glass. Insulating panels and doors qualify, RVO says, when fitted together with HR++, triple or vacuum glass. A front door on its own, without new glass, earns no ISDE. The amount per m² is in RVO’s conditions.` },
    ],
  },
});
