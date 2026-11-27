/** Rekenvoorbeelden van RVO en Milieu Centraal als test (RECETTE §17.4). */
import { describe, it, expect } from 'vitest';
import { isdeWarmtepomp, isdeIsolatie, isdeGlas, hybride, dakkapel, energielabel, warmtepompKlaar, laden, kruipruimteVloer, rangschik, btwIn, P } from './index';

const wp = (o: Partial<Parameters<typeof isdeWarmtepomp>[0]>) => isdeWarmtepomp({ kw: 4, aplus: true, slim: false, eerste: true, installatie: 2026, gekocht2026: true, ...o });
describe('ISDE warmtepomp', () => {
  it('RVO 2026 : 4 kW A+++ eerste pomp = 2 125 €', () => expect(wp({}).bedrag).toBe(2125));
  it('RVO 2026 : tweede pomp 4 kW = 900 €', () => expect(wp({ eerste: false }).bedrag).toBe(900));
  it('RVO 2027 (regeling) : 4 kW A+++ slim = 1 955 €', () => expect(wp({ installatie: 2027, gekocht2026: false, slim: true }).bedrag).toBe(1955));
  it('overgang : gekocht 2026, geplaatst 2027 = bedrag 2026, geen slimme bonus', () => { const x = wp({ installatie: 2027, gekocht2026: true, slim: true }); expect(x.bedrag).toBe(2125); expect(x.regime).toBe(2026); });
  it('Meldcodelijst : hybride 4 kW zonder A+++ = 1 925 € in 2026', () => expect(wp({ aplus: false }).bedrag).toBe(P.isde.meldcode_hybride.j2026));
  it('Milieu Centraal : lucht-water 8 kW A+++ = 3 025 €', () => expect(wp({ kw: 8 }).bedrag).toBe(P.mc.volledig.lucht_subsidie));
  it('Milieu Centraal : hybride 4 kW A+++ = 2 125 €', () => expect(wp({}).bedrag).toBe(P.mc.hybride.subsidie));
  it('tweede pomp in 2027 : niet gepubliceerd', () => expect(wp({ eerste: false, installatie: 2027, gekocht2026: false }).tweedeOnbekend).toBe(true));
  it('minimum 500 €', () => expect(wp({ kw: 0, aplus: false, installatie: 2027, gekocht2026: false }).bedrag).toBe(1025));
});
describe('ISDE isolatie en glas', () => {
  it('RVO : 36 m² biobased dak met warmtepomp = 1 350 €', () => expect(isdeIsolatie('dak', 36, { dubbel: true, biobased: true }).bedrag).toBe(1350));
  it('spouw 70 m² enkel = 367,50 €', () => expect(isdeIsolatie('spouw', 70).bedrag).toBeCloseTo(367.5));
  it('onder het minimum : niets', () => expect(isdeIsolatie('spouw', 9).bedrag).toBe(0));
  // Staatscourant 2026, 40906 (27.11.2026), art. 4.5.4 lid 1 d : spouw € 6/m² bij uitvoering op of na 1.1.2027 ; andere isolatie ongewijzigd.
  it('spouw 2027 = 6 €/m², verdubbeld 12 €/m²', () => { expect(isdeIsolatie('spouw', 70, { jaar: 2027 }).bedrag).toBe(420); expect(isdeIsolatie('spouw', 70, { jaar: 2027, dubbel: true }).bedrag).toBe(840); });
  it('dak 2027 = bedrag 2026', () => expect(isdeIsolatie('dak', 50, { jaar: 2027 }).bedrag).toBe(isdeIsolatie('dak', 50).bedrag));
  it('boven het maximum : afgetopt', () => { const x = isdeIsolatie('vloer', 200); expect(x.m2).toBe(130); expect(x.afgetopt).toBe(true); });
  it('Milieu Centraal voorzetwand 35 m² gevel ≈ 700 €', () => expect(Math.round(isdeIsolatie('gevel', 35).bedrag / 100) * 100).toBe(P.mc.voorzetwand_hoek[1]));
  it('glas 2027 : triple nieuw 55 €/m², tenzij gekocht 2026', () => { expect(isdeGlas('triple_nieuw', 10, 2027, false).bedrag).toBe(550); expect(isdeGlas('triple_nieuw', 10, 2027, true).bedrag).toBe(1110); });
  it('glas HR++ 2026 vs 2027', () => { expect(isdeGlas('hrpp', 22, 2026, true).bedrag).toBe(550); expect(isdeGlas('hrpp', 22, 2027, false).bedrag).toBe(660); });
  it('Milieu Centraal glas hoekwoning 22 m² : subsidie 550 €', () => expect(isdeGlas('hrpp', P.mc.glas_m2_hoek, 2026, true).bedrag).toBe(P.mc.glas.hoek[1]));
});
describe('rekenen', () => {
  it('hybride hoekwoning redelijk : tabel MC teruggevonden', () => {
    const x = hybride('hoek', 'redelijk', 1230, P.mc.gasprijs, P.mc.stroomprijs);
    expect(Math.round(x.gasMinder)).toBe(600); expect(Math.round(x.stroomMeer)).toBe(1440);
    expect(Math.abs(x.perJaar - 520)).toBeLessThan(10);
  });
  it('rangschik : spouw eerst bij een hoekwoning', () => expect(rangschik('hoek', P.mc.gasprijs)[0].m).toBe('spouw'));
  it('btw 21 % in 1 210 € = 210 €', () => expect(btwIn(1210, 0.21)).toBeCloseTo(210));
  it('laden : 1x25A begrensd op 3,7 kW', () => expect(laden('1x25', 11, 40, 18.5).kw).toBe(3.7));
  it('kruipruimte 35 cm : vloer mogelijk', () => { expect(kruipruimteVloer(35)).toBe(true); expect(kruipruimteVloer(30)).toBe(false); });
});
describe('regels', () => {
  const ok = { dakvlak: 'achter' as const, platDak: true, hoogte: 1.6, onderBovenVoet: 0.7, onderNok: 0.8, zijkant: 0.6, monument: false, beschermdGezicht: false, welstandsvrij: false };
  it('dakkapel achter binnen de maten : vergunningvrij', () => expect(dakkapel(ok).vrij).toBe(true));
  it('dakkapel 1,80 m hoog : niet vrij', () => expect(dakkapel({ ...ok, hoogte: 1.8 }).blokkades).toContain('hoogte'));
  it('dakkapel onderkant precies 0,5 m : niet vrij (meer dan 0,5 m)', () => expect(dakkapel({ ...ok, onderBovenVoet: 0.5 }).vrij).toBe(false));
  it('voordakvlak met welstand : niet vrij', () => expect(dakkapel({ ...ok, dakvlak: 'openbaar' }).blokkades).toContain('welstand'));
  it('energielabel 2018 geldig tot 2028 ; verlenging huur = sinds 29.5.2026', () => { const x = energielabel('verlenging', 2018, false); expect(x.geldigTot).toBe(2028); expect(x.sinds).toBe('2026-05-29'); });
  it('warmtepomp : 1975 zonder na-isolatie = hybride', () => expect(warmtepompKlaar(1975, false, false, true, false).advies).toBe('hybride'));
  it('warmtepomp : 2005 = volledig', () => expect(warmtepompKlaar(2005, false, false, false, false).klaar).toBe(true));
});
