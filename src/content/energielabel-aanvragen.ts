import { defineGuide, type Helpers } from '../lib/guide-types';

const E = (H: Helpers) => H.P.energielabel;
const tabel = (H: Helpers) => {
  const d = H.lang === 'nl'; const sinds = H.date(E(H).nieuwe_plichten);
  return H.table(
    d ? ['Situatie', 'Label verplicht?', 'Sinds'] : ['Situation', 'Label required?', 'Since'],
    d ? [['Oplevering van een nieuwe woning', 'ja', 'al langer'], ['Verkoop', 'ja', 'al langer'], ['Nieuwe verhuur', 'ja', 'al langer'], ['Monument bij verkoop of verhuur', 'ja', sinds], ['Renovatie van 25 % of meer', 'ja', sinds], ['Verlenging of vernieuwing van een huurcontract', 'ja', sinds]]
      : [['Handover of a new home', 'yes', 'for longer'], ['Sale', 'yes', 'for longer'], ['New letting', 'yes', 'for longer'], ['Listed building, on sale or letting', 'yes', sinds], ['Renovation of 25% or more', 'yes', sinds], ['Extension or renewal of a lease', 'yes', sinds]],
    `RVO, ${H.date(H.P.sources.rvo_label.published)}`,
    ['l', 'l', 'l'],
  );
};

export default defineGuide({
  id: 'energielabel-aanvragen',
  group: 'verbouw',
  order: 24,
  mini: 'label',
  miniHref: 'home',
  tool: 'mini',
  related: ['isolatie', 'warmtepomp', 'isde-subsidie', 'kozijnen-vervangen'],
  sources: ['rvo_label', 'rijks_label', 'ilt_label'],
  nl: {
    slug: 'energielabel-aanvragen',
    nav: 'Energielabel aanvragen',
    card: 'Verplicht in uw situatie, en is uw label nog geldig?',
    title: 'Energielabel aanvragen 2026: verplicht en hoe lang geldig',
    description: 'Energielabel aanvragen: verplicht bij verkoop, verhuur, verlenging van de huur of renovatie, wat er sinds mei 2026 bijkwam en hoe lang een label geldig is.',
    h1: 'Energielabel: moet u er een aanvragen, en is het uwe nog geldig?',
    intro: 'Moet u een energielabel aanvragen? Kies wat u gaat doen en vul het jaar van uw huidige label in. U ziet of een label verplicht is, sinds wanneer, en tot welk jaar uw label geldig blijft.',
    resume: (H) => `Een energielabel laat zien hoe energiezuinig een woning is, op een schaal van A++++ tot G. Het is ${H.num(E(H).geldig_jaren)} jaar geldig en wordt geregistreerd in EP-online, de website waar u uw label opzoekt met postcode en huisnummer. Volgens RVO is een label verplicht bij de oplevering van een nieuwe woning, bij verkoop en bij nieuwe verhuur. Sinds ${H.date(E(H).nieuwe_plichten)} geldt de plicht ook bij een monument dat wordt verkocht of verhuurd, bij een renovatie van ${H.num(25)} procent of meer, en bij verlenging of vernieuwing van een huurcontract. Wie een woning te koop of te huur aanbiedt, vermeldt de letter van het label en de energieprestatie-indicator in de advertentie; sinds dezelfde datum geldt dat ook voor monumenten. Een label vraagt u aan bij een energieadviseur, die de woning opneemt. Er is geen officieel tarief: de adviseur bepaalt de prijs, dus vraag een paar offertes. Heeft u een geldig label, dan hoeft u voor verkoop of verhuur geen nieuw aan te vragen. Na verduurzaming kan een nieuw label wel de moeite waard zijn: het laat kopers of huurders zien wat er is verbeterd.`,
    body: (H) => `<h2>Wanneer moet u een energielabel aanvragen?</h2>
${tabel(H)}
<p>Bron: ${H.src('rvo_label', 'RVO, energielabel woningen')}. Wie zonder label verkoopt, krijgt volgens de ${H.src('ilt_label', 'Inspectie Leefomgeving en Transport')} een boete; bij verhuur zonder label volgt een last onder dwangsom. De hoogte hangt ervan af of u particulier bent of rechtspersoon en kan elk jaar veranderen. Het bedrag zelf hebben wij niet kunnen nalezen; wij noemen het dus niet.</p>
<h2>Geldigheid</h2>
<p>Een label is ${H.num(E(H).geldig_jaren)} jaar geldig vanaf de registratie. Een label uit ${H.num(H.P.exemple.valeurs.labeljaar)} is dus geldig tot en met ${H.num(H.P.exemple.valeurs.labeljaar + E(H).geldig_jaren)}. U zoekt uw label op in EP-online met postcode en huisnummer. De ${H.src('rijks_label', 'Rijksoverheid')} legt uit hoe het aanvragen werkt.</p>
<h2>Een beter label door verduurzaming</h2>
<p>Isolatie, HR++-glas en een warmtepomp verbeteren het label. Welke maatregel u het meest oplevert per euro, ziet u op ${H.a('isolatie', 'welke isolatie eerst')}. Laat het nieuwe label pas opnemen als het werk klaar is.</p>`,
    faqs: (H) => [
      { q: 'Wat kost een energielabel?', a: `Er is geen vast tarief. De energieadviseur bepaalt de prijs, die afhangt van de woning en het werk voor de opname. Vraag een paar adviseurs om een prijs en vraag wat erin zit, zoals het bezoek, de berekening en de registratie in EP-online.` },
      { q: 'Mijn huurcontract wordt verlengd: heb ik dan een label nodig?', a: `Sinds ${H.date(E(H).nieuwe_plichten)} wel, volgens RVO: bij verlenging of vernieuwing van een huurcontract moet er een geldig label zijn. Heeft de woning al een label dat nog geldig is, dan volstaat dat. Deze plicht ligt bij de verhuurder, niet bij de huurder.` },
      { q: 'Wat telt als een renovatie van 25 procent?', a: `RVO spreekt van een renovatie waarbij een kwart of meer van de woning wordt aangepakt. Hoe dat precies wordt gemeten, staat in de regels voor energieprestatie die wij niet zelf hebben nagelezen. Twijfelt u, vraag het na bij RVO of bij een energieadviseur voordat het werk begint.` },
      { q: 'Kan ik mijn label zelf verbeteren zonder adviseur?', a: `Nee. Sinds de huidige methode neemt een energieadviseur de woning op en registreert het label. U kunt wel bewijs bewaren van wat u heeft laten doen, zoals facturen en productbladen van isolatie en glas, zodat de adviseur die maatregelen kan meetellen.` },
    ],
  },
  en: {
    slug: 'energy-label',
    nav: 'Energy label',
    card: 'Required in your situation, and is your label still valid?',
    title: 'Energy label 2026: when a Dutch home needs one, how long',
    description: 'Dutch home energy label: when it is required on sale, letting, lease renewal or renovation, what was added in May 2026, and how long your label stays valid.',
    h1: 'Energy label: do you need one, and is yours still valid?',
    intro: 'Do you need an energy label? Choose what you are doing and enter the year of your current label. You see whether a label is required, since when, and until which year your label stays valid.',
    resume: (H) => `A Dutch energy label (energielabel) shows how energy-efficient a home is, on a scale from A++++ to G. It is valid for ${H.num(E(H).geldig_jaren)} years and is registered in EP-online, the website where you look up your label by postcode and house number. According to RVO, the Netherlands Enterprise Agency, a label is required when a new home is handed over, on sale and on new letting. Since ${H.date(E(H).nieuwe_plichten)} it is also required for a listed building that is sold or let, for a renovation of ${H.num(25)} percent or more, and when a lease is extended or renewed. Anyone offering a home for sale or rent must state the label letter and the energy performance indicator in the advertisement; since the same date this also applies to listed buildings. You request a label from an energy adviser, who surveys the home. There is no official fee: the adviser sets the price, so get a few quotes. If you have a valid label, you need no new one for a sale or letting. After upgrades a new label can still be worth it: it shows buyers or tenants what has improved.`,
    body: (H) => `<h2>When is an energy label required?</h2>
${tabel(H)}
<p>Source: ${H.src('rvo_label', 'RVO, energy label for homes')}. Selling without a label brings a fine, according to the ${H.src('ilt_label', 'Human Environment and Transport Inspectorate (ILT)')}; letting without one brings an order with a penalty payment. The amount depends on whether you are a private owner or a legal entity and can change each year. We could not read the amount itself, so we do not state it.</p>
<h2>Validity</h2>
<p>A label is valid for ${H.num(E(H).geldig_jaren)} years from registration. A label from ${H.num(H.P.exemple.valeurs.labeljaar)} is therefore valid up to and including ${H.num(H.P.exemple.valeurs.labeljaar + E(H).geldig_jaren)}. You look up your label in EP-online by postcode and house number. The ${H.src('rijks_label', 'Dutch government')} explains how to request one.</p>
<h2>A better label through upgrades</h2>
<p>Insulation, HR++ glazing and a heat pump improve the label. Which measure returns most per euro is on ${H.a('isolatie', 'which insulation first')}. Have the new label surveyed only once the work is done.</p>`,
    faqs: (H) => [
      { q: 'What does an energy label cost?', a: `There is no fixed fee. The energy adviser sets the price, which depends on the home and the survey work. Ask a few advisers for a price and what it includes, such as the visit, the calculation and the registration in EP-online.` },
      { q: 'My lease is being renewed: do I need a label?', a: `Since ${H.date(E(H).nieuwe_plichten)} yes, according to RVO: when a lease is extended or renewed there must be a valid label. If the home already has a label that is still valid, that is enough. This duty lies with the landlord, not the tenant.` },
      { q: 'What counts as a renovation of 25 percent?', a: `RVO speaks of a renovation in which a quarter or more of the home is worked on. How exactly that is measured is in the energy performance rules, which we have not read ourselves. If in doubt, ask RVO or an energy adviser before the work starts.` },
      { q: 'Can I improve my label myself without an adviser?', a: `No. Under the current method an energy adviser surveys the home and registers the label. You can keep proof of what you have had done, such as invoices and product sheets for insulation and glazing, so the adviser can count those measures.` },
    ],
  },
});
