// Erreur de fond du tour 02 : la règle de transition 2026 → 2027 était dite certaine sous les résultats
// et « volgens het voornemen » dans les textes. Source relue le 27-11-2026 : regeling publiée au
// Staatscourant 2026, 40906 (en vigueur le 1-1-2027) et RVO « ISDE: wat wijzigt er vanaf 2027 ».
// La règle est maintenant écrite partout de la même façon, comme règle, et 2027 n'est plus « voorlopig ».
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { koopVoor } from '../src/lib/minis/_kit';
import { P } from '../src/lib/engine/params';

const fichiers = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? fichiers(p) : [p]; });
const src = fichiers('src').filter((f) => /\.(ts|tsx|astro)$/.test(f) && !f.includes('.test.') && !/redactiebeleid|editorial-policy|dakkapel/.test(f)); // dakkapel : « provisionally listed », « sign the quote » pour la commune, sans lien avec l'ISDE

describe('overgang 2026 → 2027 : één regel, zonder voorbehoud', () => {
  it('geen « voornemen », « voorlopig » of « Tekent u de offerte » meer in de teksten', () => {
    const fout = src.filter((f) => /voornemen|voorgenomen|voorlopig|provisional|planned changes|Tekent u de offerte|Sign the quote/i.test(readFileSync(f, 'utf8')));
    expect(fout).toEqual([]);
  });
  it('resultaat en tekst zeggen hetzelfde : aankoop uiterlijk 31 december 2026, getekende offerte = bewijs', () => {
    expect(koopVoor('nl')).toBe('Koopt u uiterlijk 31 december 2026 en gebeurt het werk in 2027, dan krijgt u het bedrag van 2026. Een getekende offerte uit 2026 telt als bewijs.');
    const gemeen = readFileSync('src/content/_gemeen.ts', 'utf8');
    expect(gemeen).toContain('Koopt u uiterlijk ${uiterlijk(H)} en gebeurt het werk in 2027, dan krijgt u het bedrag van 2026; een getekende offerte uit 2026 telt als bewijs.');
  });
  it('bron : regeling in de Staatscourant van 27 november 2026', () => {
    expect(P.sources.stcrt_isde_2027.url).toBe('https://www.officielebekendmakingen.nl/stcrt-2026-40906.html');
    expect(P.sources.stcrt_isde_2027.published).toBe('2026-11-27');
    expect(P.isde.isolatie.spouw.per_m2_2027).toBe(6);
  });
});
