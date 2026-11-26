/** Register van de rekenhulppagina's: elk bestand uit `src/content/` wird hier geladen. */
import type { PageDef, Group } from './guide-types';
const mods = import.meta.glob<{ default: PageDef }>(['../content/*.ts', '!../content/_*.ts', '!../content/accueil.ts', '!../content/*.test.ts'], { eager: true });
export const PAGES: PageDef[] = Object.entries(mods)
  .map(([file, m]) => {
    const g = m.default;
    const base = file.split('/').pop()!.replace(/\.ts$/, '');
    if (g.id !== base) throw new Error(`${file}: id « ${g.id} » ≠ bestandsnaam`);
    return g;
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
export const GROUPS: Group[] = ['subsidie', 'warmte', 'isolatie', 'verbouw'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
