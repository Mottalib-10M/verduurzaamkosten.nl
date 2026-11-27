/** Kruipruimte : vloer- of bodemisolatie volgens de hoogte (vuistregel Milieu Centraal), met ISDE van elk. */
import { isdeIsolatie, kruipruimteVloer, P } from '../engine';
import { T, eur, num, V, mcDatum, pad, aanvragen, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Vloer of bodem isoleren?', 'Insulate the floor or the ground?'),
  cta: T(l, 'Netto prijs van vloerisolatie', 'Net price of floor insulation'),
  exemple: () => T(l, `${P.exemple.description.nl}; kruipruimte van ${V.kruip_cm} cm onder ${V.vloer_m2} m² vloer`, `${P.exemple.description.en}; a ${V.kruip_cm} cm crawl space under ${V.vloer_m2} m² of floor`),
  inputs: [
    { id: 'cm', label: T(l, 'Hoogte onder de balken', 'Height below the joists'), def: V.kruip_cm, unit: 'cm', max: 300 },
    { id: 'm2', label: T(l, 'Oppervlakte', 'Area'), def: V.vloer_m2, unit: 'm²', max: 1000 },
  ],
  run: (v) => {
    const vloer = isdeIsolatie('vloer', v.m2), bodem = isdeIsolatie('bodem', v.m2);
    const kan = kruipruimteVloer(v.cm);
    const s = (m3: number) => (m3 / P.mc.vloer_hoek_m2) * v.m2;
    return {
      verdict: true,
      reponse: kan ? T(l, 'Vloerisolatie kan', 'Floor insulation fits') : T(l, 'Bodemisolatie', 'Ground insulation'),
      head: [T(l, 'ISDE vloer · bodem', 'ISDE floor · ground'), `${eur(vloer.bedrag, l)} · ${eur(bodem.bedrag, l)}`],
      ensuite: kan ? { texte: T(l, 'Reken uw offerte voor vloerisolatie netto uit.', 'Work out your floor insulation quote net.'), lien: [T(l, 'Vloerisolatie netto', 'Floor insulation net'), pad('vloerisolatie', l)] } : aanvragen(l),
      rows: [
        [T(l, 'Gas minder per jaar, vloer · bodem', 'Less gas per year, floor · ground'), `${num(s(P.mc.vloer.hoek[2]), l)} · ${num(s(P.mc.bodem_hoek[2]), l)} m³`],
      ],
      alert: T(l, 'Vloer en bodem boven elkaar: ISDE voor één van de twee.', 'Floor and ground stacked: ISDE for only one of the two.'),
      note: T(l, `Vuistregel van Milieu Centraal: minstens ${num(P.mc.kruipruimte_min_cm, l)} cm onder de balken; installateurs kunnen andere eisen stellen. Besparing naar rato van de hoekwoning (${mcDatum('mc_bodem', l)}).`, `Milieu Centraal’s rule of thumb: at least ${num(P.mc.kruipruimte_min_cm, l)} cm below the joists; installers may set other limits. Saving scaled from the end-of-terrace example (${mcDatum('mc_bodem', l)}).`),
    };
  },
});
